(() => {
  const config = window.PRYAMIKOM_CONFIG || {};
  document.querySelectorAll('[data-store]').forEach((element) => {
    const value = String(config[element.dataset.store] || '').trim();
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:') return;
      const link = document.createElement('a');
      link.className = element.className;
      link.href = url.href;
      link.innerHTML = element.innerHTML.replace('Coming soon', 'Открыть магазин');
      element.replaceWith(link);
    } catch (_) { /* Магазин пока недоступен. */ }
  });
  const email = String(config.supportEmail || '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll('[data-support-email]').forEach((element) => {
      const link = document.createElement('a');
      link.href = `mailto:${email}`;
      link.textContent = email;
      element.replaceWith(link);
    });
  }
})();
