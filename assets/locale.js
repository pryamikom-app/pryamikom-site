(() => {
  const script = document.currentScript;
  const pages = ['home', 'support', 'terms', 'privacy'];
  const page = script.dataset.page;
  if (!pages.includes(page)) return;
  const base = new URL('../', script.src);
  const target = new URL(`en/${page === 'home' ? '' : `${page}/`}`, base);
  target.search = window.location.search;
  target.hash = window.location.hash;
  window.location.replace(target.href);
})();
