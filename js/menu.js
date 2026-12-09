'use strict';

function initMenu() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (!burger || !nav) return;

  function setMenuOpen(isOpen) {
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('nav--open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
  }

  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  // один обработчик на всё меню: клик по любой ссылке закрывает его
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
      setMenuOpen(false);
      burger.focus();
    }
  });

  // если окно растянули до десктопа с открытым меню, закрываем его
  const desktopQuery = window.matchMedia('(min-width: 1025px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  });
}
