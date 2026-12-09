'use strict';

function initFilter() {
  const filter = document.querySelector('.filter');
  const buttons = document.querySelectorAll('.filter__button');
  const items = document.querySelectorAll('.projects__item');
  const status = document.querySelector('.projects__status');
  if (!filter) return;

  // один обработчик на все кнопки фильтра
  filter.addEventListener('click', (event) => {
    const button = event.target.closest('.filter__button');
    if (!button) return;

    // если кнопка уже выбрана, ничего не делаем
    if (button.classList.contains('filter__button--active')) return;

    buttons.forEach((item) => {
      item.classList.remove('filter__button--active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('filter__button--active');
    button.setAttribute('aria-pressed', 'true');

    const visibleItems = showProjects(items, button.dataset.filter);
    status.textContent = `Показано проектов: ${visibleItems.length}`;
    animateProjects(visibleItems);
  });
}

function showProjects(items, category) {
  const visibleItems = [];

  items.forEach((item) => {
    if (category === 'all' || item.dataset.category === category) {
      item.hidden = false;
      visibleItems.push(item);
    } else {
      item.hidden = true;
    }
  });

  return visibleItems;
}
