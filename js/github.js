'use strict';

// Дата последнего обновления сайта берётся из GitHub API
const REPO_API_URL = 'https://api.github.com/repos/OCHEKOVSKIY/my-first-site';

async function showLastUpdate() {
  const block = document.querySelector('.footer__updated');
  const time = document.querySelector('.footer__date');
  if (!block || !time) return;

  try {
    const response = await fetch(REPO_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub ответил с кодом ${response.status}`);
    }

    const repo = await response.json();
    const date = new Date(repo.pushed_at);

    time.dateTime = repo.pushed_at;
    time.textContent = date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    block.hidden = false;
  } catch (error) {
    // строчка в подвале не главное: если не получилось, просто не показываем её
    console.warn('Не удалось получить дату обновления:', error.message);
  }
}
