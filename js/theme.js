'use strict';

const THEME_KEY = 'theme';

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    // localStorage бывает недоступен, например в приватном режиме
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // не сохранилось - тема просто сбросится после перезагрузки
  }
}

function setTheme(theme) {
  const button = document.querySelector('.theme-toggle');

  document.documentElement.dataset.theme = theme;

  if (theme === 'light') {
    button.setAttribute('aria-label', 'Включить тёмную тему');
  } else {
    button.setAttribute('aria-label', 'Включить светлую тему');
  }
}

function initTheme() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  // по умолчанию тёмная тема, светлая - только если её выбрали раньше
  if (getSavedTheme() === 'light') {
    setTheme('light');
  } else {
    setTheme('dark');
  }

  button.addEventListener('click', () => {
    const newTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    saveTheme(newTheme);
  });
}
