(() => {
  const cfg = window.JARDEN_SITE_CONFIG || {};
  const owner = cfg.githubOwner;
  const repo = cfg.repository;
  const downloads = [
    { id: 'windowsDownloadButton', file: cfg.windowsSetupFile || 'JARDEN_9.1.0_Setup.exe', label: 'Windows' },
    { id: 'androidDownloadButton', file: cfg.androidApkFile || 'JARDEN_9.1.0.apk', label: 'Android' }
  ];
  downloads.forEach(item => {
    const button = document.getElementById(item.id);
    if (!button) return;
    if (owner && repo) {
      button.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases/latest/download/${encodeURIComponent(item.file)}`;
    } else {
      button.href = `https://github.com/${encodeURIComponent(owner || '')}/${encodeURIComponent(repo || '')}/releases`;
    }
    button.addEventListener('click', event => {
      if (!owner || !repo) {
        event.preventDefault();
        alert('İndirme bağlantısı henüz yapılandırılmadı.');
      }
    });
  });
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();