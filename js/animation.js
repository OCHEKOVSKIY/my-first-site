'use strict';

// Анимации на GSAP. Если библиотека не загрузилась или пользователь
// попросил систему уменьшить движение, страница просто остаётся статичной.

function canAnimate() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return typeof window.gsap !== 'undefined' && !reduceMotion;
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
    ease: 'power3.out',
  });
}

function animateOnScroll() {
  const elements = gsap.utils.toArray('.section__title, .service-card, .projects__list, .stats__item, .clients, .steps__item, .contacts__address');

  elements.forEach((element) => {
    gsap.from(element, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        once: true,
      },
    });
  });
}

function animateCounters() {
  const numbers = document.querySelectorAll('[data-count]');

  numbers.forEach((number) => {
    const target = Number(number.dataset.count);
    const suffix = number.dataset.suffix || '';
    const counter = { value: 0 };

    number.textContent = `0${suffix}`;

    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: number,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        number.textContent = Math.round(counter.value).toLocaleString('ru-RU') + suffix;
      },
    });
  });
}

// вызывается из filter.js после смены категории
function animateProjects(items) {
  if (!canAnimate()) return;

  gsap.fromTo(items, { opacity: 0, y: 20 }, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.05,
    overwrite: true,
    clearProps: 'opacity,transform',
  });

  // высота блока поменялась, пересчитываем точки срабатывания ниже по странице
  ScrollTrigger.refresh();
}

// Фоновое видео на первом экране
function initHeroVideo() {
  const video = document.querySelector('.hero__video');
  const pauseButton = document.querySelector('.hero__pause');
  if (!video || !pauseButton) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  // при экономии трафика или без анимаций остаётся только постер
  if (reduceMotion || saveData) return;

  video.play()
    .then(() => {
      pauseButton.hidden = false;
    })
    .catch(() => {});

  pauseButton.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
      pauseButton.textContent = 'Остановить фон';
    } else {
      video.pause();
      pauseButton.textContent = 'Включить фон';
    }
  });
}
