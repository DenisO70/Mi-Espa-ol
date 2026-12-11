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
    const checkUpdate = () => {
      if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', checkUpdate);
    if (registration.waiting) offlineNotice('Обновление готово. Закройте Mi Español и откройте снова.');
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (worker) worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          offlineNotice('Обновление готово. Закройте Mi Español и откройте снова.');
        }
      });
    });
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
