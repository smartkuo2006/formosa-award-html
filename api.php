<?php
declare(strict_types=1);

header('Cache-Control: no-store');
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (safe for RDS LONGBLOB)
const VALID_CATEGORIES = ['visual', 'product', 'spatial', 'interactive'];

function json_response(array $payload, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function connect_db(): mysqli {
    $config = @parse_ini_file('/etc/lamp-rds.ini');
    if (!$config || empty($config['host']) || empty($config['password'])) {
        throw new RuntimeException('找不到 /etc/lamp-rds.ini 或設定不完整');
    }
    $db = new mysqli($config['host'], 'lamp_app', $config['password'], 'lamp_lab', 3306);
    $db->set_charset('utf8mb4');
    return $db;
}

function detect_magic_mime(string $data): ?string {
    if (strlen($data) < 12) {
        return null;
    }
    if (substr($data, 0, 4) === "\x89PNG") {
        return 'image/png';
    }
    if (substr($data, 0, 3) === "\xFF\xD8\xFF") {
        return 'image/jpeg';
    }
    if (substr($data, 0, 4) === 'RIFF' && substr($data, 8, 4) === 'WEBP') {
        return 'image/webp';
    }
    if (substr($data, 0, 5) === '%PDF-') {
        return 'application/pdf';
    }
    return null;
}

function format_row(array $row): array {
    $id = $row['id'];
    $encoded = rawurlencode($id);
    return [
        'id' => $id,
        'title' => $row['title'],
        'category' => $row['category'],
        'entrantName' => $row['entrant_name'],
        'email' => $row['email'],
        'organization' => $row['organization'],
        'description' => $row['description'],
        'createdAt' => $row['created_at'],
        'builtin' => false,
        'storageBackend' => 'rds-mysql',
        'file' => [
            'originalName' => $row['file_name'],
            'mimeType' => $row['mime_type'],
            'sizeBytes' => (int) $row['file_size'],
            'digest' => $row['sha256'],
            'url' => "api.php?action=file&id={$encoded}",
            'downloadUrl' => "api.php?action=file&id={$encoded}&download=1",
        ],
    ];
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

try {
    $db = connect_db();

    if ($method === 'GET' && $action === 'ping') {
        $db->query('SELECT 1 FROM submissions LIMIT 1');
        json_response(['ok' => true, 'backend' => 'rds-mysql']);
    }

    if ($method === 'GET' && $action === 'list') {
        $sql = 'SELECT id, title, category, entrant_name, email, organization, description,
                       file_name, mime_type, file_size, sha256, created_at
                FROM submissions
                ORDER BY created_at DESC';
        $res = $db->query($sql);
        $items = [];
        while ($row = $res->fetch_assoc()) {
            $items[] = format_row($row);
        }
        json_response(['ok' => true, 'count' => count($items), 'items' => $items]);
    }

    if ($method === 'GET' && $action === 'file') {
        $id = trim((string) ($_GET['id'] ?? ''));
        if ($id === '') {
            json_response(['error' => '缺少作品編號'], 400);
        }
        $stmt = $db->prepare('SELECT file_name, mime_type, file_data FROM submissions WHERE id = ? LIMIT 1');
        $stmt->bind_param('s', $id);
        $stmt->execute();
        $stmt->store_result();
        if ($stmt->num_rows === 0) {
            json_response(['error' => '找不到作品檔案'], 404);
        }
        $stmt->bind_result($fileName, $mimeType, $fileData);
        $stmt->fetch();
        $stmt->close();

        $download = ($_GET['download'] ?? '') === '1';
        $encodedName = rawurlencode($fileName ?: 'artwork');
        header('Content-Type: ' . ($mimeType ?: 'application/octet-stream'));
        header('Content-Length: ' . strlen($fileData));
        header(
            'Content-Disposition: ' .
            ($download ? "attachment; filename*=UTF-8''{$encodedName}" : 'inline')
        );
        echo $fileData;
        exit;
    }

    if ($method === 'POST') {
        $title = trim((string) ($_POST['title'] ?? ''));
        $category = trim((string) ($_POST['category'] ?? ''));
        $entrant = trim((string) ($_POST['entrantName'] ?? ''));
        $email = trim((string) ($_POST['email'] ?? ''));
        $org = trim((string) ($_POST['organization'] ?? '')) ?: '個人參賽';
        $desc = trim((string) ($_POST['description'] ?? ''));

        if (mb_strlen($title) < 2 || mb_strlen($title) > 100) {
            json_response(['error' => '作品名稱需介於 2 到 100 字之間'], 400);
        }
        if (!in_array($category, VALID_CATEGORIES, true)) {
            json_response(['error' => '請選擇正確的參賽組別'], 400);
        }
        if (mb_strlen($entrant) < 2 || mb_strlen($entrant) > 60) {
            json_response(['error' => '參賽者名稱需介於 2 到 60 字之間'], 400);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_response(['error' => '請輸入有效的聯絡信箱'], 400);
        }
        if (mb_strlen($desc) < 10 || mb_strlen($desc) > 1200) {
            json_response(['error' => '作品說明需介於 10 到 1200 字之間'], 400);
        }

        if (!isset($_FILES['artwork']) || $_FILES['artwork']['error'] !== UPLOAD_ERR_OK) {
            json_response(['error' => '請選擇要上傳的作品圖檔或 PDF（單檔上限 5 MB）'], 400);
        }

        $tmpPath = $_FILES['artwork']['tmp_name'];
        $origName = basename((string) ($_FILES['artwork']['name'] ?? 'artwork'));
        $raw = file_get_contents($tmpPath);
        if ($raw === false || strlen($raw) === 0) {
            json_response(['error' => '無法讀取上傳檔案'], 400);
        }
        if (strlen($raw) > MAX_UPLOAD_BYTES) {
            json_response(['error' => '檔案超過 RDS 單檔 5 MB 上限，請壓縮後重新上傳'], 413);
        }

        $mime = detect_magic_mime($raw);
        if ($mime === null) {
            json_response(['error' => '檔案格式不符，僅支援 JPG、PNG、WebP 與 PDF'], 400);
        }

        $id = 'FDA-2026-' . strtoupper(bin2hex(random_bytes(3)));
        $size = strlen($raw);
        $sha256 = hash('sha256', $raw);
        $createdAt = gmdate('Y-m-d\TH:i:s\Z');

        $stmt = $db->prepare(
            'INSERT INTO submissions
             (id, title, category, entrant_name, email, organization, description,
              file_name, mime_type, file_size, sha256, file_data, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $nullBlob = null;
        $stmt->bind_param(
            'sssssssssisbs',
            $id,
            $title,
            $category,
            $entrant,
            $email,
            $org,
            $desc,
            $origName,
            $mime,
            $size,
            $sha256,
            $nullBlob,
            $createdAt
        );
        $stmt->send_long_data(11, $raw);
        $stmt->execute();
        $stmt->close();

        $record = format_row([
            'id' => $id,
            'title' => $title,
            'category' => $category,
            'entrant_name' => $entrant,
            'email' => $email,
            'organization' => $org,
            'description' => $desc,
            'file_name' => $origName,
            'mime_type' => $mime,
            'file_size' => $size,
            'sha256' => $sha256,
            'created_at' => $createdAt,
        ]);

        json_response(['ok' => true, 'submission' => $record], 201);
    }

    if ($method === 'DELETE') {
        $id = trim((string) ($_GET['id'] ?? ''));
        if ($id === '') {
            json_response(['error' => '缺少作品編號'], 400);
        }
        $stmt = $db->prepare('DELETE FROM submissions WHERE id = ?');
        $stmt->bind_param('s', $id);
        $stmt->execute();
        $affected = $stmt->affected_rows;
        $stmt->close();

        if ($affected === 0) {
            json_response(['error' => '找不到此報名編號'], 404);
        }
        json_response(['deleted' => true, 'id' => $id]);
    }

    json_response(['error' => '不支援的請求方式'], 405);
} catch (Throwable $err) {
    error_log('[api.php] ' . $err->getMessage());
    json_response(['ok' => false, 'error' => 'RDS 資料庫連線或寫入失敗：' . $err->getMessage()], 500);
}
