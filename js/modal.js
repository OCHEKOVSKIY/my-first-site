'use strict';

function initModal() {
  const modal = document.querySelector('.modal');

  // если браузер не умеет <dialog>, ссылки просто откроют видео в новой вкладке
  if (!modal || typeof modal.showModal !== 'function') return;

  const video = modal.querySelector('.modal__video');
  const title = modal.querySelector('.modal__title');
  const closeButton = modal.querySelector('.modal__close');
  let lastLink = null;

  function openModal(link) {
    // защита от двойного клика: второе открытие игнорируем
    if (modal.open) return;

    lastLink = link;
    title.textContent = link.dataset.title || 'Видео';
    video.src = link.href;
    modal.showModal();

    // браузер может запретить автозапуск, тогда пользователь нажмёт play сам
    video.play().catch(() => {});
  }

  function closeModal() {
    modal.close();
  }

  // один обработчик на документ ловит клики по всем ссылкам с data-video
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-video]');
    if (!link) return;

    // ctrl/cmd + клик — пусть откроется в новой вкладке, как обычная ссылка
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    openModal(link);
  });

  closeButton.addEventListener('click', closeModal);

  // клик по затемнённому фону вокруг окна.
  // event.detail — номер клика подряд: при двойном клике по карточке второй клик
  // попадает уже на фон открытого окна, и без этой проверки окно сразу закрывалось
  modal.addEventListener('click', (event) => {
    if (event.target === modal && event.detail === 1) {
      closeModal();
    }
  });

  // событие close срабатывает и от кнопки, и от Escape
  modal.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load(); // так браузер перестаёт докачивать видео

    if (lastLink) {
      lastLink.focus();
    }
  });

  video.addEventListener('error', () => {
    if (modal.open && video.getAttribute('src')) {
      title.textContent = 'Не удалось загрузить видео, попробуйте позже';
    }
  });
}
