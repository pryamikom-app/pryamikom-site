(() => {
  document.querySelectorAll('[data-language-switch]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = new URL(link.href);
      target.search = window.location.search;
      target.hash = window.location.hash;
      event.preventDefault();
      window.location.assign(target.href);
    });
  });
  const config = window.PRYAMIKOM_CONFIG || {};
  document.querySelectorAll('[data-store]').forEach((element) => {
    const value = String(config[element.dataset.store] || '').trim();
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:') return;
      const link = document.createElement('a');
      link.className = element.className;
      link.href = url.href;
      link.innerHTML = element.innerHTML.replace('Coming soon', document.documentElement.lang === 'en' ? 'Open store' : 'Открыть магазин');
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
