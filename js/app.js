(function () {
  const STORAGE_KEY = 'fda_2026_submissions_v1';
  const CATEGORY_LABELS = {
    visual: '視覺傳達',
    product: '產品設計',
    spatial: '空間建築',
    interactive: '數位互動',
  };

  function svgDataUrl(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }

  const BUILTIN_SAMPLES = [
    {
      id: 'FDA-2026-S001',
      title: '北門老街街區指標重整',
      category: 'visual',
      entrantName: '陳冠宇',
      email: 'kuanyu.chen@example.org',
      organization: '實踐大學 媒體傳達設計學系',
      description:
        '針對北門周邊巷弄與騎樓指示牌雜亂、字體大小不一的問題，重新整理中英日三語層級與方向箭頭規範，並以鋁板網印製作耐候立牌，讓步行旅客能更快找到捷運出口與周邊古蹟。',
      createdAt: '2026-12-09T09:15:00Z',
      builtin: true,
      storageBackend: 'builtin',
      file: {
        originalName: 'beimen-wayfinding-board.svg',
        mimeType: 'image/svg+xml',
        sizeBytes: 3420,
        digest: 'sample-beimen-wayfinding-01',
        dataUrl: svgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
            <rect width="800" height="500" fill="#F2F3F5"/>
            <rect x="44" y="40" width="712" height="420" fill="#FFFFFF" stroke="#D7DBE0"/>
            <rect x="76" y="76" width="280" height="348" fill="#1F3A56"/>
            <rect x="96" y="96" width="44" height="44" fill="#FFFFFF"/>
            <text x="118" y="126" text-anchor="middle" fill="#1F3A56" font-family="sans-serif" font-size="22" font-weight="700">N</text>
            <text x="156" y="116" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="700">北門郵局</text>
            <text x="156" y="138" fill="#B9C7D6" font-family="sans-serif" font-size="12">Beimen Post Office 120m</text>
            <text x="96" y="200" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="600">← 捷運北門站 2 號出口</text>
            <text x="96" y="282" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="600">↑ 撫臺街洋樓</text>
            <text x="96" y="364" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="600">→ 迪化街南段</text>
            <polyline points="480,180 600,180 600,264" fill="none" stroke="#1F3A56" stroke-width="3"/>
            <circle cx="480" cy="180" r="7" fill="#1F3A56"/>
            <text x="400" y="408" fill="#525C66" font-family="sans-serif" font-size="12">鋁板烤漆 420 × 1280 mm · 中英雙語字級對照</text>
          </svg>
        `),
      },
    },
    {
      id: 'FDA-2026-S002',
      title: '摺疊式桌上型作業燈 M2',
      category: 'product',
      entrantName: '吳宜庭、黃柏翰',
      email: 'm2.desklight@example.org',
      organization: '國立臺北科技大學 工業設計系',
      description:
        '給租屋族與小書桌使用的可摺疊工作燈。主結構以 2mm 鋁合金板折彎成形，利用阻尼轉軸免螺絲調整照射角度，完全收合後厚度不到兩公分，搬家時可直接平放進背包。',
      createdAt: '2026-12-09T14:40:00Z',
      builtin: true,
      storageBackend: 'builtin',
      file: {
        originalName: 'folding-lamp-m2-drawing.svg',
        mimeType: 'image/svg+xml',
        sizeBytes: 3680,
        digest: 'sample-folding-lamp-02',
        dataUrl: svgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
            <rect width="800" height="500" fill="#F4F5F6"/>
            <rect x="44" y="40" width="712" height="420" fill="#FFFFFF" stroke="#D7DBE0"/>
            <line x1="120" y1="372" x2="680" y2="372" stroke="#1E242B" stroke-width="2"/>
            <rect x="190" y="358" width="160" height="14" rx="2" fill="#2A3138"/>
            <line x1="250" y1="358" x2="345" y2="164" stroke="#2A3138" stroke-width="14" stroke-linecap="round"/>
            <line x1="345" y1="164" x2="520" y2="196" stroke="#2A3138" stroke-width="12" stroke-linecap="round"/>
            <circle cx="345" cy="164" r="10" fill="#FFFFFF" stroke="#1F3A56" stroke-width="3"/>
            <text x="90" y="92" fill="#1E242B" font-family="sans-serif" font-size="18" font-weight="700">M2 側視機構圖</text>
            <text x="90" y="116" fill="#636C75" font-family="sans-serif" font-size="12">2mm 陽極處理鋁板 · 收合厚度 18mm</text>
          </svg>
        `),
      },
    },
    {
      id: 'FDA-2026-S003',
      title: '嘉義舊穀倉社區閱覽室',
      category: 'spatial',
      entrantName: '許哲瑋',
      email: 'chewei.hsu@example.org',
      organization: '逢甲大學 建築專業學院',
      description:
        '保留既有紅磚牆與木屋架結構，在室內置入模組化樺木夾板書架與長桌。平日白天引入高窗自然光作為社區自修與閱讀空間，週末則可將書架推至兩側，騰出空地舉辦講座與小型市集。',
      createdAt: '2026-12-10T02:20:00Z',
      builtin: true,
      storageBackend: 'builtin',
      file: {
        originalName: 'granary-section-plan.svg',
        mimeType: 'image/svg+xml',
        sizeBytes: 3910,
        digest: 'sample-granary-room-03',
        dataUrl: svgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
            <rect width="800" height="500" fill="#F2F3F5"/>
            <rect x="44" y="40" width="712" height="420" fill="#FFFFFF" stroke="#D7DBE0"/>
            <polygon points="120,210 400,104 680,210" fill="none" stroke="#2A3138" stroke-width="2.5"/>
            <line x1="120" y1="210" x2="680" y2="210" stroke="#2A3138" stroke-width="2"/>
            <rect x="132" y="210" width="18" height="175" fill="#B8C0C8"/>
            <rect x="650" y="210" width="18" height="175" fill="#B8C0C8"/>
            <line x1="96" y1="385" x2="704" y2="385" stroke="#1E242B" stroke-width="2.5"/>
            <rect x="180" y="275" width="78" height="110" fill="#F4F5F6" stroke="#1F3A56" stroke-width="1.5"/>
            <rect x="542" y="275" width="78" height="110" fill="#F4F5F6" stroke="#1F3A56" stroke-width="1.5"/>
            <rect x="315" y="340" width="170" height="10" fill="#2A3138"/>
            <text x="96" y="425" fill="#525C66" font-family="sans-serif" font-size="12">剖面圖 A-A'（比例 1:100）· 既有木屋架保留與移動式書架</text>
          </svg>
        `),
      },
    },
    {
      id: 'FDA-2026-S004',
      title: '台鐵誤點即時查詢介面改版',
      category: 'interactive',
      entrantName: '鄭宇辰',
      email: 'yuchen.cheng@example.org',
      organization: '個人參賽',
      description:
        '整理台鐵公開時刻表與即時動態資料的手機版網頁設計。把通勤族最常確認的月台編號、實際延誤分鐘與下一班替代車次集中在同一卡片，減少進站趕車時來回切換查詢頁的負擔。',
      createdAt: '2026-12-10T07:05:00Z',
      builtin: true,
      storageBackend: 'builtin',
      file: {
        originalName: 'tra-commute-wireframe.svg',
        mimeType: 'image/svg+xml',
        sizeBytes: 3550,
        digest: 'sample-tra-commute-04',
        dataUrl: svgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
            <rect width="800" height="500" fill="#F2F3F5"/>
            <rect x="44" y="40" width="712" height="420" fill="#FFFFFF" stroke="#D7DBE0"/>
            <rect x="118" y="76" width="236" height="348" rx="14" fill="#F8F9FA" stroke="#C6CCD4" stroke-width="1.5"/>
            <rect x="134" y="96" width="204" height="42" rx="4" fill="#1F3A56"/>
            <text x="148" y="122" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="700">台北 → 板橋（南下）</text>
            <rect x="134" y="152" width="204" height="86" rx="4" fill="#FFFFFF" stroke="#D7DBE0"/>
            <text x="148" y="176" fill="#1E242B" font-family="sans-serif" font-size="15" font-weight="700">區間車 1187</text>
            <text x="278" y="176" fill="#B42318" font-family="sans-serif" font-size="13" font-weight="700">晚 4 分</text>
            <text x="148" y="202" fill="#525C66" font-family="sans-serif" font-size="12">4A 月台 · 預計 18:19 進站</text>
            <text x="412" y="138" fill="#1E242B" font-family="sans-serif" font-size="18" font-weight="700">單畫面通勤資訊整理</text>
            <text x="412" y="172" fill="#525C66" font-family="sans-serif" font-size="13">月台編號與誤點分鐘數置頂呈現</text>
          </svg>
        `),
      },
    },
  ];

  const state = {
    useRdsApi: false,
    rdsItems: [],
    selectedFile: null,
    selectedCategoryFilter: 'all',
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function formatBytes(bytes) {
    const n = Number(bytes || 0);
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso || '--';
    }
  }

  function loadLocalSubmissions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalSubmissions(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch {
      return false;
    }
  }

  function getUserSubmissions() {
    return state.useRdsApi ? state.rdsItems : loadLocalSubmissions();
  }

  function getAllSubmissions() {
    return [...getUserSubmissions(), ...BUILTIN_SAMPLES];
  }

  function getFilePreviewSrc(item) {
    return item.file.url || item.file.dataUrl;
  }

  function getFileDownloadHref(item) {
    return item.file.downloadUrl || item.file.dataUrl;
  }

  function dataUrlToBlobUrl(dataUrl) {
    const [header, body] = dataUrl.split(',');
    const mimeMatch = header.match(/data:([^;]+)/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    if (header.includes(';base64')) {
      const bin = atob(body);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: mime }));
    }
    return URL.createObjectURL(new Blob([decodeURIComponent(body)], { type: mime }));
  }

  function openFilePreview(item) {
    if (item.file.url) {
      window.open(item.file.url, '_blank', 'noopener');
      return;
    }
    const blobUrl = dataUrlToBlobUrl(item.file.dataUrl);
    window.open(blobUrl, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  }

  async function detectBackend() {
    const badge = $('dbModeBadge');
    try {
      const res = await fetch('api.php?action=ping', { cache: 'no-store' });
      const text = await res.text();
      const data = JSON.parse(text);
      if (res.ok && data && data.ok) {
        state.useRdsApi = true;
        if (badge) badge.textContent = '儲存模式：AWS RDS MySQL（已連線）';
        await loadRdsSubmissions();
        return;
      }
    } catch {
      // Static preview mode (GitHub Pages or local file)
    }
    state.useRdsApi = false;
    if (badge) badge.textContent = '儲存模式：本機瀏覽器預覽';
    refreshStats();
  }

  async function loadRdsSubmissions() {
    if (!state.useRdsApi) return;
    try {
      const res = await fetch('api.php?action=list', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && Array.isArray(data.items)) {
        state.rdsItems = data.items;
      }
    } catch {
      // ignore transient error
    }
    refreshStats();
  }

  function generateId() {
    const hex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .toUpperCase()
      .padStart(6, '0');
    return 'FDA-2026-' + hex;
  }

  async function computeDigest(file) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await file.arrayBuffer();
        const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hashBuf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch {
      // fallback on plain HTTP
    }
    return 'local-' + file.size.toString(16) + '-' + Date.now().toString(16);
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('無法讀取檔案'));
      reader.readAsDataURL(file);
    });
  }

  function refreshStats() {
    const userItems = getUserSubmissions();
    const all = getAllSubmissions();
    const totalBytes = all.reduce((sum, x) => sum + Number(x.file?.sizeBytes || 0), 0);

    $('statTotalCount').textContent = all.length;
    $('statUploadedCount').textContent = userItems.length;
    $('statStorageSize').textContent = formatBytes(totalBytes);
    $('navSubmissionCount').textContent = all.length;
  }

  async function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === 'tab-' + tabName);
    });
    if (tabName === 'gallery') {
      if (state.useRdsApi) await loadRdsSubmissions();
      renderGallery();
    }
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-tab-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(link.dataset.tabLink);
    });
  });

  const dropzone = $('dropzone');
  const fileInput = $('inputArtwork');

  function showFormAlert(message) {
    const box = $('formAlert');
    if (!message) {
      box.classList.add('hidden');
      box.textContent = '';
      return;
    }
    box.textContent = message;
    box.classList.remove('hidden');
  }

  function setSelectedFile(file) {
    showFormAlert('');
    if (!file) {
      state.selectedFile = null;
      fileInput.value = '';
      $('dropzoneEmpty').classList.remove('hidden');
      $('dropzonePreview').classList.add('hidden');
      $('previewImg').classList.add('hidden');
      $('previewPdf').classList.add('hidden');
      return;
    }
    if (!/\.(jpe?g|png|webp|pdf)$/i.test(file.name)) {
      showFormAlert('僅支援 JPG、PNG、WebP 或 PDF 格式。');
      return;
    }
    if (file.size > 5 * 1024 * 1024 && state.useRdsApi) {
      showFormAlert('RDS 模式單檔上限為 5 MB，請壓縮後重新選擇。');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      showFormAlert('檔案超過 20 MB 上限，請壓縮後重新選擇。');
      return;
    }

    state.selectedFile = file;
    $('dropzoneEmpty').classList.add('hidden');
    $('dropzonePreview').classList.remove('hidden');
    $('selectedFileInfo').textContent = file.name + ' (' + formatBytes(file.size) + ')';

    if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
      $('previewImg').classList.add('hidden');
      $('previewPdf').classList.remove('hidden');
      $('previewPdfName').textContent = file.name;
    } else {
      $('previewPdf').classList.add('hidden');
      readFileAsDataUrl(file).then((url) => {
        $('previewImg').src = url;
        $('previewImg').classList.remove('hidden');
      });
    }
  }

  dropzone.addEventListener('click', (e) => {
    if (e.target.id === 'clearFileBtn') return;
    fileInput.click();
  });
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files.length) setSelectedFile(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files.length) setSelectedFile(fileInput.files[0]);
  });
  $('clearFileBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    setSelectedFile(null);
  });

  function generateSamplePngFile() {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      canvas.width = 880;
      canvas.height = 550;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f4f5f6';
      ctx.fillRect(0, 0, 880, 550);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(36, 36, 808, 478);
      ctx.strokeStyle = '#d7dbe0';
      ctx.strokeRect(36, 36, 808, 478);
      ctx.strokeStyle = '#1f3a56';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(120, 175, 290, 170);
      ctx.strokeRect(150, 205, 110, 110);
      ctx.strokeRect(275, 205, 105, 50);
      ctx.strokeRect(275, 265, 105, 50);
      ctx.fillStyle = '#1c2026';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('可堆疊桌面文具收納盤', 470, 215);
      ctx.fillStyle = '#5a626e';
      ctx.font = '16px sans-serif';
      ctx.fillText('材質：回收 ABS 再生料 / 霧面處理', 470, 255);
      ctx.fillText('尺寸：240 x 140 x 38 mm', 470, 285);
      canvas.toBlob((blob) => {
        resolve(new File([blob], 'desk-organizer-sheet.png', { type: 'image/png' }));
      }, 'image/png');
    });
  }

  $('fillDemoBtn').addEventListener('click', async () => {
    const radio = document.querySelector('input[name="category"][value="product"]');
    if (radio) radio.checked = true;
    $('inputTitle').value = '可堆疊桌面文具收納盤';
    $('inputEntrant').value = '林家豪';
    $('inputEmail').value = 'chiahao.lin@example.org';
    $('inputOrg').value = '國立臺灣科技大學 設計系';
    $('inputDesc').value =
      '針對設計系工作室桌面零散的剪刀、尺規與隨身碟設計的分格收納盤。單一模具可上下卡扣堆疊，使用回收 ABS 再生料射出成型，方便依桌面大小自由增減層數。';
    const file = await generateSamplePngFile();
    setSelectedFile(file);
  });

  $('submissionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showFormAlert('');

    const title = $('inputTitle').value.trim();
    const entrantName = $('inputEntrant').value.trim();
    const email = $('inputEmail').value.trim();
    const organization = $('inputOrg').value.trim() || '個人參賽';
    const description = $('inputDesc').value.trim();
    const category = document.querySelector('input[name="category"]:checked')?.value || 'visual';

    if (title.length < 2) return showFormAlert('請輸入至少 2 字的作品名稱。');
    if (entrantName.length < 2) return showFormAlert('請輸入參賽者或團隊名稱。');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFormAlert('請輸入有效的聯絡信箱。');
    if (description.length < 10) return showFormAlert('作品說明至少需 10 字。');
    if (!state.selectedFile) return showFormAlert('請先選擇作品圖檔或 PDF 檔案。');

    const submitBtn = $('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = '上傳中...';

    try {
      let record;
      if (state.useRdsApi) {
        const fd = new FormData();
        fd.append('category', category);
        fd.append('title', title);
        fd.append('entrantName', entrantName);
        fd.append('email', email);
        fd.append('organization', organization);
        fd.append('description', description);
        fd.append('artwork', state.selectedFile, state.selectedFile.name);

        const res = await fetch('api.php', { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          return showFormAlert(data.error || '上傳至 RDS 失敗（HTTP ' + res.status + '）');
        }
        record = data.submission;
        await loadRdsSubmissions();
      } else {
        const file = state.selectedFile;
        const dataUrl = await readFileAsDataUrl(file);
        const digest = await computeDigest(file);
        record = {
          id: generateId(),
          title,
          category,
          entrantName,
          email,
          organization,
          description,
          createdAt: new Date().toISOString(),
          builtin: false,
          storageBackend: 'browser-local',
          file: {
            originalName: file.name,
            mimeType: file.type || 'application/octet-stream',
            sizeBytes: file.size,
            digest,
            dataUrl,
          },
        };
        const list = loadLocalSubmissions();
        list.unshift(record);
        if (!saveLocalSubmissions(list)) {
          return showFormAlert('檔案超過瀏覽器本機暫存空間上限，請改用較小圖片（建議 2 MB 以內）再試。');
        }
        refreshStats();
      }

      renderReceipt(record);
      e.currentTarget.reset();
      setSelectedFile(null);
    } catch (err) {
      showFormAlert('送出失敗：' + err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '送出報名';
    }
  });

  function renderReceipt(sub) {
    $('receiptId').textContent = sub.id;
    $('receiptMsg').textContent =
      '作品「' +
      sub.title +
      '」已完成收件' +
      (sub.storageBackend === 'rds-mysql' ? '並寫入 AWS RDS MySQL。' : '。');

    const previewLink = $('receiptPreviewLink');
    previewLink.href = '#preview';
    previewLink.onclick = (e) => {
      e.preventDefault();
      openFilePreview(sub);
    };
    const dlLink = $('receiptDownloadLink');
    dlLink.href = getFileDownloadHref(sub);
    dlLink.setAttribute('download', sub.file.originalName);

    const cells = [
      ['參賽組別', CATEGORY_LABELS[sub.category] || sub.category],
      ['檔案名稱', sub.file.originalName + ' (' + formatBytes(sub.file.sizeBytes) + ')'],
      ['儲存後端', sub.storageBackend === 'rds-mysql' ? 'AWS RDS MySQL (LONGBLOB)' : '本機瀏覽器暫存'],
      ['校驗摘要', sub.file.digest.slice(0, 22) + '...'],
      ['參賽者', sub.entrantName + ' · ' + sub.organization],
      ['收件時間', formatDate(sub.createdAt)],
    ];

    $('receiptGrid').innerHTML = cells
      .map(
        ([label, val]) =>
          '<div class="receipt-cell"><span>' +
          escapeHtml(label) +
          '</span><strong>' +
          escapeHtml(val) +
          '</strong></div>',
      )
      .join('');

    const card = $('receiptCard');
    card.classList.remove('hidden');
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  $('goGalleryBtn').addEventListener('click', () => switchTab('gallery'));

  function renderGallery() {
    const q = $('gallerySearch').value.trim().toLowerCase();
    const cat = state.selectedCategoryFilter;
    const all = getAllSubmissions().filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (q) {
        const hay = [item.id, item.title, item.entrantName, item.organization, item.description]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('galleryStatus').textContent = '共 ' + all.length + ' 件作品';
    const grid = $('galleryGrid');
    if (all.length === 0) {
      grid.innerHTML = '<div class="muted">目前沒有符合條件的作品。</div>';
      return;
    }

    grid.innerHTML = all
      .map((item) => {
        const isPdf = item.file.mimeType === 'application/pdf';
        const thumb = isPdf
          ? '<div class="work-pdf-placeholder"><span class="file-tag">PDF</span><span>' +
            escapeHtml(item.file.originalName) +
            '</span></div>'
          : '<img src="' + escapeHtml(getFilePreviewSrc(item)) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" />';
        return (
          '<article class="work-card" data-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="work-thumb">' +
          thumb +
          '</div>' +
          '<div class="work-body">' +
          '<div class="work-meta-top"><span>' +
          escapeHtml(CATEGORY_LABELS[item.category] || item.category) +
          '</span><code>' +
          escapeHtml(item.id) +
          '</code></div>' +
          '<h3 class="work-title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<div class="work-author">' +
          escapeHtml(item.entrantName) +
          ' · ' +
          escapeHtml(item.organization) +
          '</div>' +
          '<p class="work-desc">' +
          escapeHtml(item.description) +
          '</p>' +
          '<div class="work-footer"><span>' +
          escapeHtml(formatDate(item.createdAt)) +
          '</span><span>' +
          escapeHtml(formatBytes(item.file.sizeBytes)) +
          '</span></div>' +
          '</div></article>'
        );
      })
      .join('');

    grid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => {
        const found = all.find((x) => x.id === card.dataset.id);
        if (found) openModal(found);
      });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCategoryFilter = btn.dataset.category;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderGallery();
    });
  });
  $('gallerySearch').addEventListener('input', renderGallery);

  function openModal(item) {
    const isPdf = item.file.mimeType === 'application/pdf';
    const preview = isPdf
      ? '<div class="work-pdf-placeholder" style="padding:36px;"><span class="file-tag">PDF</span><strong>' +
        escapeHtml(item.file.originalName) +
        '</strong></div>'
      : '<img src="' + escapeHtml(getFilePreviewSrc(item)) + '" alt="' + escapeHtml(item.title) + '" />';

    $('modalBody').innerHTML =
      '<div class="work-meta-top" style="padding-right:70px;"><span>' +
      escapeHtml(CATEGORY_LABELS[item.category] || item.category) +
      '</span><code>' +
      escapeHtml(item.id) +
      '</code></div>' +
      '<h2 id="modalTitle" style="margin:6px 0 4px;font-size:1.25rem;">' +
      escapeHtml(item.title) +
      '</h2>' +
      '<div class="work-author">' +
      escapeHtml(item.entrantName) +
      ' · ' +
      escapeHtml(item.organization) +
      '</div>' +
      '<div class="modal-preview">' +
      preview +
      '</div>' +
      '<p style="margin:12px 0;white-space:pre-line;">' +
      escapeHtml(item.description) +
      '</p>' +
      '<div class="modal-meta">' +
      '<div><strong>檔案名稱：</strong>' +
      escapeHtml(item.file.originalName) +
      '</div>' +
      '<div><strong>檔案大小：</strong>' +
      escapeHtml(formatBytes(item.file.sizeBytes)) +
      '</div>' +
      '<div><strong>儲存位置：</strong>' +
      (item.storageBackend === 'rds-mysql' ? 'AWS RDS MySQL' : item.builtin ? '範例作品' : '本機瀏覽器暫存') +
      '</div>' +
      '<div><strong>收件時間：</strong>' +
      escapeHtml(formatDate(item.createdAt)) +
      '</div>' +
      '</div>' +
      '<div class="modal-actions">' +
      '<button type="button" class="btn btn-primary" id="modalPreviewBtn">新分頁檢視</button>' +
      '<a href="' +
      escapeHtml(getFileDownloadHref(item)) +
      '" download="' +
      escapeHtml(item.file.originalName) +
      '" class="btn btn-secondary">下載原檔</a>' +
      (!item.builtin ? '<button type="button" class="btn btn-danger" id="deleteSubmissionBtn">刪除此筆資料</button>' : '') +
      '</div>';

    const previewBtn = $('modalPreviewBtn');
    if (previewBtn) {
      previewBtn.addEventListener('click', () => openFilePreview(item));
    }

    const delBtn = $('deleteSubmissionBtn');
    if (delBtn) {
      delBtn.addEventListener('click', async () => {
        if (!confirm('確定要刪除「' + item.title + '」？')) return;
        if (state.useRdsApi) {
          const res = await fetch('api.php?id=' + encodeURIComponent(item.id), { method: 'DELETE' });
          if (!res.ok) return alert('刪除失敗，請稍後再試。');
          await loadRdsSubmissions();
        } else {
          const next = loadLocalSubmissions().filter((x) => x.id !== item.id);
          saveLocalSubmissions(next);
          refreshStats();
        }
        closeModal();
        renderGallery();
      });
    }

    $('detailModal').classList.remove('hidden');
  }

  function closeModal() {
    $('detailModal').classList.add('hidden');
  }

  $('closeModalBtn').addEventListener('click', closeModal);
  $('detailModal').addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  detectBackend();
})();
