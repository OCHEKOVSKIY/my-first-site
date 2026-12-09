'use strict';

// Этот файл подключён в <head>, чтобы тема применилась до отрисовки страницы.
// Кнопку переключения подключает main.js, когда страница уже загружена.

const THEME_KEY = 'cinestatic-theme';

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    // localStorage может быть недоступен, например в приватном режиме
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // не сохранилось — не страшно, тема просто сбросится при перезагрузке
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const button = document.querySelector('.theme-toggle');
  if (button) {
    const label = theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему';
    button.setAttribute('aria-label', label);
  }

  const metaColor = document.querySelector('meta[name="theme-color"]');
  if (metaColor) {
    metaColor.content = theme === 'light' ? '#f3f0ea' : '#0f0f0f';
  }
}

function initThemeToggle() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  // подпись кнопки ставим заново, в <head> кнопки ещё не было
  applyTheme(document.documentElement.dataset.theme);

  button.addEventListener('click', () => {
    const newTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    saveTheme(newTheme);
  });
}

// класс no-js меняем на js — по нему CSS понимает, что скрипты работают
document.documentElement.classList.replace('no-js', 'js');
applyTheme(getSavedTheme() === 'light' ? 'light' : 'dark');
