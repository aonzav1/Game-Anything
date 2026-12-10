// Browser locale boot for Runway 2026: supports 'th' (default) and 'en' + live switching.
(() => {
  const scriptSrc = document.currentScript?.src || location.href;
  const requested = new URLSearchParams(location.search).get('lang');
  let currentLang = requested === 'en' ? 'en' : 'th';
  document.documentElement.lang = currentLang;

  const cache = new Map();
  let activeTable = {};
  let onSwitchCallback = null;

  function loadTable(lang) {
    if (cache.has(lang)) return Promise.resolve(cache.get(lang));
    return fetch(new URL(`i18n/${lang}.json`, scriptSrc))
      .then((response) => {
        if (!response.ok) throw new Error(`Cannot load locale ${lang}: HTTP ${response.status}`);
        return response.json();
      })
      .then((table) => {
        cache.set(lang, table);
        return table;
      });
  }

  function applyDom(table) {
    activeTable = table;
    for (const element of document.querySelectorAll('[data-i18n]')) {
      const key = element.dataset.i18n;
      if (Object.hasOwn(table, key)) element.textContent = table[key];
    }
    for (const element of document.querySelectorAll('[data-i18n-label]')) {
      const key = element.dataset.i18nLabel;
      if (Object.hasOwn(table, key)) element.setAttribute('aria-label', table[key]);
    }
    const switcher = document.querySelector('[data-ga-locale-switch]');
    if (switcher && switcher.tagName === 'A') {
      const next = currentLang === 'th' ? 'en' : 'th';
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      switcher.setAttribute('href', `?${url.searchParams.toString()}`);
    }
  }

  function t(key, vars = {}) {
    if (!Object.hasOwn(activeTable, key)) throw new Error(`Missing ${currentLang} translation: ${key}`);
    return activeTable[key].replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
  }

  window.GAI18nOnSwitch = (cb) => { onSwitchCallback = cb; };
  window.GAI18nLang = () => currentLang;
  window.GAI18nSwitch = async (nextLang) => {
    const lang = nextLang === 'en' ? 'en' : 'th';
    currentLang = lang;
    document.documentElement.lang = lang;
    const table = await loadTable(lang);
    applyDom(table);
    if (onSwitchCallback) onSwitchCallback(t, lang);
    return t;
  };

  window.GAI18n = loadTable(currentLang).then((table) => {
    applyDom(table);
    return t;
  });
})();
