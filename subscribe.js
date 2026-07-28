const subscribeForm = document.getElementById('subscribe-form');
const thankYou = document.getElementById('thank-you');

const THANK_YOU_MESSAGE = {
  ko: (name) => name
    ? `${name}님, 신청해주셔서 감사합니다. 앞으로 좋은 소식으로 자주 찾아뵙겠습니다.`
    : '신청해주셔서 감사합니다. 앞으로 좋은 소식으로 자주 찾아뵙겠습니다.',
  en: (name) => name
    ? `Thank you, ${name}! We'll be back soon with good news.`
    : "Thank you for subscribing! We'll be back soon with good news."
};

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const lang = localStorage.getItem('site-lang') === 'en' ? 'en' : 'ko';
  const messageEl = thankYou.querySelector('.message');
  messageEl.textContent = THANK_YOU_MESSAGE[lang](name);
  subscribeForm.style.display = 'none';
  thankYou.style.display = 'block';
});
