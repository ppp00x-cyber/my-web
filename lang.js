const LANG_KEY = 'site-lang';
const langToggle = document.getElementById('lang-toggle');

function applyLang(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'ko';

  document.querySelectorAll('[data-ko]').forEach((el) => {
    const text = lang === 'en' ? el.dataset.en : el.dataset.ko;
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll('[data-ko-placeholder]').forEach((el) => {
    const text = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.koPlaceholder;
    if (text !== undefined) el.setAttribute('placeholder', text);
  });

  if (langToggle) langToggle.textContent = lang === 'en' ? '한국어' : 'EN';
  localStorage.setItem(LANG_KEY, lang);
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const current = localStorage.getItem(LANG_KEY) || 'ko';
    applyLang(current === 'ko' ? 'en' : 'ko');
  });
}

applyLang(localStorage.getItem(LANG_KEY) || 'ko');
