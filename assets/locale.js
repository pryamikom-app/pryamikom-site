(() => {
  const script = document.currentScript;
  const pages = ['home', 'support', 'terms', 'privacy'];
  const page = script.dataset.page;
  if (!pages.includes(page)) return;
  const languages = Array.isArray(navigator.languages)
    ? navigator.languages : (navigator.language ? [navigator.language] : []);
  const language = languages.map((value) => String(value).toLowerCase().split('-')[0])
    .find((value) => value === 'ru' || value === 'en') || 'ru';
  const base = new URL('../', script.src);
  const target = new URL(`${language}/${page === 'home' ? '' : `${page}/`}`, base);
  target.search = window.location.search;
  target.hash = window.location.hash;
  window.location.replace(target.href);
})();
