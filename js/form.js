'use strict';

const DRAFT_KEY = 'cinestatic-form-draft';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{10,}$/;

function initForm() {
  const form = document.querySelector('.form');
  if (!form) return;

  // с JS показываем свои сообщения об ошибках вместо браузерных
  form.noValidate = true;
  restoreDraft(form);

  form.addEventListener('input', (event) => {
    saveDraft(form);

    // если поле уже подсвечено ошибкой, проверяем его заново на лету
    if (event.target.getAttribute('aria-invalid') === 'true') {
      validateField(event.target);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = form.querySelectorAll('.form__input');
    let firstInvalid = null;

    fields.forEach((field) => {
      const isValid = validateField(field);
      if (!isValid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    sendForm(form);
  });
}

function getErrorText(field) {
  const value = field.value.trim();

  if (value === '') {
    return 'Заполните это поле';
  }
  if (field.name === 'name' && value.length < 2) {
    return 'Имя слишком короткое';
  }
  if (field.name === 'contact' && !EMAIL_PATTERN.test(value) && !PHONE_PATTERN.test(value)) {
    return 'Введите телефон или e-mail, например +7 900 000-00-00';
  }
  if (field.name === 'message' && value.length < 10) {
    return 'Опишите задачу чуть подробнее';
  }
  return '';
}

function validateField(field) {
  const errorText = getErrorText(field);
  const errorElement = document.getElementById(field.getAttribute('aria-describedby'));

  field.setAttribute('aria-invalid', String(errorText !== ''));
  if (errorElement) {
    errorElement.textContent = errorText;
  }

  return errorText === '';
}

// Бэкенда у сайта нет, поэтому заявка открывается в почтовой программе
function sendForm(form) {
  const button = form.querySelector('.form__submit');
  const status = form.querySelector('.form__status');

  // защита от двойного нажатия
  if (button.disabled) return;
  button.disabled = true;

  const data = new FormData(form);
  const subject = 'Заявка с сайта';
  const body = `Имя: ${data.get('name')}\nКонтакт: ${data.get('contact')}\n\n${data.get('message')}`;

  window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  status.textContent = 'Открываем почтовую программу. Если она не открылась, напишите нам на shishkin@cinestatic.ru';
  form.reset();
  form.querySelectorAll('.form__input').forEach((field) => field.removeAttribute('aria-invalid'));
  clearDraft();

  setTimeout(() => {
    button.disabled = false;
  }, 3000);
}

// Черновик формы: если человек случайно закрыл вкладку, текст не пропадёт

function saveDraft(form) {
  const draft = Object.fromEntries(new FormData(form));

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    // нет места или localStorage выключен — работаем без черновика
  }
}

function restoreDraft(form) {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (!draft) return;

    Object.entries(draft).forEach(([name, value]) => {
      const field = form.elements[name];
      if (field) {
        field.value = value;
      }
    });
  } catch (error) {
    // в хранилище оказался битый JSON — просто удаляем его
    clearDraft();
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    // ничего не делаем
  }
}
