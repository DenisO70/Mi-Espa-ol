// Локальный HTML на компьютере работает напрямую. Кэш PWA нужен только на сайте.
if (location.protocol !== 'file:' && window.isSecureContext && 'serviceWorker' in navigator) {
  function offlineNotice(message) {
    const note = document.createElement('div');
    note.className = 'toast';
    note.setAttribute('role', 'status');
    note.textContent = message;
    document.body.append(note);
    setTimeout(() => note.remove(), 6000);
  }
  const firstVisit = !navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js').then(registration => {
    const installing = registration.installing;
    if (installing) installing.addEventListener('statechange', () => {
      if (installing.state === 'redundant' && firstVisit) {
        offlineNotice('Не удалось сохранить уроки. Откройте приложение ещё раз при подключении к сети.');
      }
    });
    if (firstVisit) navigator.serviceWorker.ready.then(() => {
      offlineNotice('Уроки сохранены. Можно заниматься без интернета.');
    });
  }).catch(() => {
    offlineNotice('Офлайн-режим недоступен. Проверьте подключение и откройте приложение снова.');
  });
}
