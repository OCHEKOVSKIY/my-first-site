'use strict';

function initFilter() {
  const filter = document.querySelector('.filter');
  const items = document.querySelectorAll('.projects__item');
  const status = document.querySelector('.projects__status');
  if (!filter || items.length === 0) return;

  // делегирование: один обработчик на всю группу кнопок
  filter.addEventListener('click', (event) => {
    const button = event.target.closest('.filter__button');

    // повторный клик по уже выбранной кнопке ничего не делает
    if (!button || button.classList.contains('filter__button--active')) return;

    setActiveButton(filter, button);
    const visibleItems = showCategory(items, button.dataset.filter);

    if (status) {
      status.textContent = `Показано проектов: ${visibleItems.length}`;
    }
    animateProjects(visibleItems);
  });
}

function setActiveButton(filter, activeButton) {
  const buttons = filter.querySelectorAll('.filter__button');

  buttons.forEach((button) => {
    const isActive = button === activeButton;
    button.classList.toggle('filter__button--active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function showCategory(items, category) {
  const visibleItems = [];

  items.forEach((item) => {
    const isVisible = category === 'all' || item.dataset.category === category;
    item.hidden = !isVisible;

    if (isVisible) {
      visibleItems.push(item);
    }
  });

  return visibleItems;
}
