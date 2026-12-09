'use strict';

function initModal() {
  const modal = document.querySelector('.modal');
  if (!modal) return;

  const video = modal.querySelector('.modal__video');
  const title = modal.querySelector('.modal__title');
  const closeButton = modal.querySelector('.modal__close');
  let lastLink = null;

  function openModal(link) {
    // если окно уже открыто (двойной клик), второй раз не открываем
    if (modal.open) return;

    lastLink = link;
    title.textContent = link.dataset.title;
    video.src = link.href;
    modal.showModal();
    document.body.classList.add('no-scroll');

    // браузер может запретить автозапуск, тогда видео запустят кнопкой
    video.play().catch(() => {});
  }

  // ловим клики по всем ссылкам с data-video через document
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-video]');
    if (!link) return;

    event.preventDefault();
    openModal(link);
  });

  closeButton.addEventListener('click', () => {
    modal.close();
  });

  // close срабатывает и от кнопки, и от Escape
  modal.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.body.classList.remove('no-scroll');

    // возвращаем фокус на ссылку, с которой открыли окно
    if (lastLink) {
      lastLink.focus();
    }
  });
}
