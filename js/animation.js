'use strict';

function canAnimate() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // если GSAP не загрузился или анимации выключены в системе, ничего не анимируем
  return typeof gsap !== 'undefined' && !reduceMotion;
}

function initAnimations() {
  if (!canAnimate()) return;

  gsap.registerPlugin(ScrollTrigger);
  animateHero();
  animateOnScroll();
  animateCounters();
}

function animateHero() {
  gsap.from('.hero__label, .hero__title, .hero__text, .hero__buttons', {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
  });
}

function animateOnScroll() {
  const elements = document.querySelectorAll('.section__title, .service-card, .projects__list, .stats__item, .clients, .steps__item, .contacts__address');

  elements.forEach((element) => {
    gsap.from(element, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
      },
    });
  });
}

function animateCounters() {
  const numbers = document.querySelectorAll('.stats__number');

  numbers.forEach((number) => {
    const target = Number(number.dataset.count);
    const suffix = number.dataset.suffix || '';
    const counter = { value: 0 };

    number.textContent = '0' + suffix;

    gsap.to(counter, {
      value: target,
      duration: 2,
      scrollTrigger: {
        trigger: number,
        start: 'top 90%',
      },
      onUpdate: () => {
        number.textContent = Math.round(counter.value).toLocaleString('ru-RU') + suffix;
      },
    });
  });
}

// плавное появление карточек после фильтрации
function animateProjects(items) {
  if (!canAnimate()) return;

  gsap.fromTo(items, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 });

  // высота страницы поменялась, ScrollTrigger должен пересчитать позиции
  ScrollTrigger.refresh();
}

function initHeroVideo() {
  const video = document.querySelector('.hero__video');
  const pauseButton = document.querySelector('.hero__pause');
  if (!video || !pauseButton) return;

  // при отключённых анимациях фоновое видео не включаем, остаётся постер
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // если браузер запретил автозапуск, просто остаётся постер
  video.play().catch(() => {});
  pauseButton.hidden = false;

  pauseButton.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      pauseButton.textContent = 'Остановить фон';
    } else {
      video.pause();
      pauseButton.textContent = 'Включить фон';
    }
  });
}
