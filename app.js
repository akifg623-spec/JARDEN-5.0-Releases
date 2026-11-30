(() => {
  const cfg = window.JARDEN_SITE_CONFIG || {};
  const button = document.getElementById('downloadButton');
  const valid = cfg.githubOwner && cfg.repository && !String(cfg.githubOwner).includes('GITHUB_');
  if (valid) {
    button.href = `https://github.com/${encodeURIComponent(cfg.githubOwner)}/${encodeURIComponent(cfg.repository)}/releases/latest/download/${encodeURIComponent(cfg.setupFile || 'JARDEN_5.0.0_Setup.exe')}`;
    button.setAttribute('download', '');
  } else {
    button.href = '#';
    button.addEventListener('click', e => {
      e.preventDefault();
      alert('İndirme bağlantısı henüz yayınlanmadı. Siteyi yayınlamadan önce config.js dosyasına GitHub kullanıcı adı ve depo adını girin.');
    });
  }
  document.getElementById('year').textContent = new Date().getFullYear();
})();
