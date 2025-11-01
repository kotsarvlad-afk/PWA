// Пример: формируем deep link с UTM и редиректом
const BOT_USERNAME = 'lucky777pulse_bot';
const btn = document.getElementById('botLink');

// Считываем UTM (если пришёл)
function getParam(name){
  const url = new URL(location.href);
  return url.searchParams.get(name);
}

const utm_source = getParam('utm_source') || 'landing';
const utm_campaign = getParam('utm_campaign') || 'pwa_run';

// собираем старт-параметр, чтобы бот мог получить utm: start=utm_source|utm_campaign
// Закодируем, чтобы не было пробелов
const startParam = encodeURIComponent(JSON.stringify({utm_source, utm_campaign}));

function makeTelegramLink(){
  // tg://open? — не универсален, используем https t.me link
  return `https://t.me/${BOT_USERNAME}?start=${startParam}`;
}

btn.href = makeTelegramLink();

// Отправляем событие в GA (если установлен)
if(window.gtag){
  gtag('event','landing_visit', { 'utm_source': utm_source, 'utm_campaign': utm_campaign });
}

// Регистрация service worker
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('/service-worker.js').catch(err => console.log('SW error', err));
}

