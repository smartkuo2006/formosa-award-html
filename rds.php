<?php
header('Content-Type: text/plain; charset=UTF-8');
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $config = parse_ini_file('/etc/lamp-rds.ini');
    if (!$config || empty($config['host']) || empty($config['password'])) {
        throw new RuntimeException('Missing /etc/lamp-rds.ini');
    }
    $db = new mysqli($config['host'], 'lamp_app', $config['password'], 'lamp_lab', 3306);
    $result = $db->query('SELECT message FROM messages WHERE id = 1');
    echo $result->fetch_assoc()['message'] . "\n";
} catch (Throwable $error) {
    error_log($error->getMessage());
    http_response_code(500);
    echo "Database check failed\n";
}
