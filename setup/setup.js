const introScreen = document.getElementById('introScreen');
const orgScreen = document.getElementById('orgScreen');
const nameScreen = document.getElementById('nameScreen');
const verificationScreen = document.getElementById('verificationScreen');

const introTitle = document.getElementById('introTitle');
const introDescription = document.getElementById('introDescription');
const setupSteps = document.getElementById('setupSteps');

const introContinueButton = document.getElementById('introContinueButton');
const orgCards = document.querySelectorAll('.org-card');
const orgContinueButton = document.getElementById('orgContinueButton');
const orgStatus = document.getElementById('orgStatus');
const setupForm = document.getElementById('setupForm');

// Поля знакомства
const nameField = document.getElementById('userNameField');
const nameInput = document.getElementById('userName');
const nameError = document.getElementById('userNameError');

const nickNameField = document.getElementById('userNickNameField');
const nickNameInput = document.getElementById('userNickName');
const nickNameHelper = document.getElementById('userNickNameHelper');
const nickNameError = document.getElementById('userNickNameError');

const positionField = document.getElementById('userPositionField');
const positionInput = document.getElementById('userPosition');
const positionError = document.getElementById('userPositionError');

const signatureField = document.getElementById('userSignatureField');
const signatureInput = document.getElementById('userSignature');
const signatureError = document.getElementById('userSignatureError');

const contactSection = document.getElementById('userContactSection');
const contactTypeInputs = document.querySelectorAll('input[name="userContactType"]');
const contactValueField = document.getElementById('userContactValueField');
const contactValueInput = document.getElementById('userContactValue');
const contactValueLabel = document.getElementById('userContactValueLabel');
const contactValueError = document.getElementById('userContactValueError');

const timeZoneField = document.getElementById('userTimeZoneField');
const timeZoneSelect = document.getElementById('userTimeZone');
const timeZoneError = document.getElementById('userTimeZoneError');

const status = document.getElementById('status');

// Элементы проверки
const verificationForm = document.getElementById('verificationForm');
const verificationUrlField = document.getElementById('verificationUrlField');
const verificationUrlInput = document.getElementById('verificationUrl');
const verificationUrlError = document.getElementById('verificationUrlError');
const verifyButton = document.getElementById('verifyButton');

const resultScreen = document.getElementById('resultScreen');
const resultBadge = document.getElementById('resultBadge');
const resultIcon = document.getElementById('resultIcon');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const retryButton = document.getElementById('retryButton');

// Хост форума
const FORUM_HOSTNAME = 'forum.arizona-rp.com';

// Текст XenForo при отсутствии полномочий
const PERMISSION_DENIED_TEXT =
  'У Вас недостаточно прав для просмотра этой страницы или для выполнения этого действия.';

// Выбранная организация ('judge' | 'fbi')
let selectedOrganization = null;

// Создаём область для результата проверки
const verificationStatus = document.createElement('p');

verificationStatus.className = 'verification-status';
verificationStatus.setAttribute('aria-live', 'polite');

verificationForm.insertAdjacentElement('afterend', verificationStatus);


function getSelectedContactType() {
  const checked = Array.from(contactTypeInputs).find((input) => input.checked);
  return checked?.value === 'vk' ? 'vk' : 'discord';
}

function setSelectedContactType(type) {
  const normalized = type === 'vk' ? 'vk' : 'discord';
  contactTypeInputs.forEach((input) => {
    input.checked = input.value === normalized;
  });
  contactValueLabel.textContent = normalized === 'vk' ? 'Ссылка на VK' : 'Ваш Discord';
}

// Показываем поля должности и контактных данных только для ФБР
function updatePositionFieldVisibility() {
  const isFbi = selectedOrganization === 'fbi';
  positionField.hidden = !isFbi;
  positionInput.required = isFbi;
  contactSection.hidden = !isFbi;
  contactValueInput.required = isFbi;

  if (!isFbi) {
    clearFieldError(positionField, positionError);
    clearFieldError(contactValueField, contactValueError);
  }
}


// Управление состоянием выбора организации
function setSelectedOrganization(orgId) {
  selectedOrganization = orgId || null;
  orgStatus.textContent = '';

  orgCards.forEach((card) => {
    const isSelected = card.dataset.org === selectedOrganization;
    card.classList.toggle('is-selected', isSelected);
    card.setAttribute('aria-checked', String(isSelected));
  });

  orgContinueButton.disabled = !selectedOrganization;
  updatePositionFieldVisibility();
}

orgCards.forEach((card) => {
  card.addEventListener('click', () => {
    setSelectedOrganization(card.dataset.org);
  });
});


// Управление состоянием ошибок полей (M3)
function setFieldError(field, errorEl, message, helperEl = null) {
  field.classList.add('invalid');
  errorEl.textContent = message;
  errorEl.hidden = false;
  if (helperEl) {
    helperEl.hidden = true;
  }
}

function clearFieldError(field, errorEl, helperEl = null) {
  field.classList.remove('invalid');
  errorEl.textContent = '';
  errorEl.hidden = true;
  if (helperEl) {
    helperEl.hidden = false;
  }
}

function clearAllErrors() {
  clearFieldError(nameField, nameError);
  clearFieldError(nickNameField, nickNameError, nickNameHelper);
  clearFieldError(positionField, positionError);
  clearFieldError(signatureField, signatureError);
  clearFieldError(contactValueField, contactValueError);
  clearFieldError(timeZoneField, timeZoneError);
  status.textContent = '';
}

// Сбрасываем ошибку при вводе в конкретное поле
nameInput.addEventListener('input', () => clearFieldError(nameField, nameError));
nickNameInput.addEventListener('input', () => clearFieldError(nickNameField, nickNameError, nickNameHelper));
positionInput.addEventListener('input', () => clearFieldError(positionField, positionError));
signatureInput.addEventListener('input', () => clearFieldError(signatureField, signatureError));
contactValueInput.addEventListener('input', () => clearFieldError(contactValueField, contactValueError));
contactTypeInputs.forEach((input) => {
  input.addEventListener('change', () => {
    setSelectedContactType(input.value);
    clearFieldError(contactValueField, contactValueError);
  });
});
timeZoneSelect.addEventListener('change', () => clearFieldError(timeZoneField, timeZoneError));
verificationUrlInput.addEventListener('input', () => clearFieldError(verificationUrlField, verificationUrlError));


// Преобразует ссылку на тему в URL проверки /threads/<id>/gazar-judge
function buildVerificationUrl(rawValue) {
  let parsedUrl;

  try {
    parsedUrl = new URL(rawValue);
  } catch {
    return null;
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    return null;
  }

  if (parsedUrl.hostname.toLowerCase() !== FORUM_HOSTNAME) {
    return null;
  }

  const threadMatch = parsedUrl.pathname.match(/^\/threads\/(?:[^/]+\.)?(\d+)(?:\/|$)/);
  if (!threadMatch) {
    return null;
  }

  const threadId = threadMatch[1];
  return `https://${FORUM_HOSTNAME}/threads/${threadId}/gazar-judge`;
}


// Плавное переключение экранов
function showScreen(screen) {
  [introScreen, orgScreen, nameScreen, verificationScreen, resultScreen].forEach((item) => {
    item.classList.remove('active');
    item.hidden = true;
  });

  screen.hidden = false;
  void screen.offsetWidth;
  screen.classList.add('active');
}


// Показываем итоговый экран проверки
function showResultScreen({ success, title, message }) {
  resultBadge.classList.remove('is-success', 'is-error');
  resultBadge.classList.add(success ? 'is-success' : 'is-error');

  resultIcon.textContent = success ? 'check' : 'close';
  resultTitle.textContent = title;
  resultMessage.textContent = message;
  retryButton.hidden = success;

  showScreen(resultScreen);
}


retryButton.addEventListener('click', () => {
  verificationStatus.textContent = '';
  clearFieldError(verificationUrlField, verificationUrlError);
  showScreen(verificationScreen);
  verificationUrlInput.focus();
});

// Определяем часовой пояс браузера
function detectTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch (error) {
    console.error('Не удалось определить часовой пояс:', error);
    return 'UTC';
  }
}


// Заполняем список часовых поясов
function populateTimeZones(selectedTimeZone) {
  const detectedTimeZone = selectedTimeZone || detectTimeZone();

  let timeZones = [];

  if (typeof Intl.supportedValuesOf === 'function') {
    timeZones = Intl.supportedValuesOf('timeZone');
  }

  if (!timeZones.includes(detectedTimeZone)) {
    timeZones.push(detectedTimeZone);
  }

  if (!timeZones.includes('UTC')) {
    timeZones.push('UTC');
  }

  timeZones.sort((a, b) => a.localeCompare(b));

  timeZoneSelect.replaceChildren();

  timeZones.forEach((timeZone) => {
    const option = document.createElement('option');

    option.value = timeZone;
    option.textContent = timeZone;
    option.selected = timeZone === detectedTimeZone;

    timeZoneSelect.appendChild(option);
  });
}


// Загружаем сохранённые данные и определяем состояние настройки
chrome.storage.local.get(
  [
    'userOrganization',
    'userName',
    'userNickName',
    'userPosition',
    'userSignature',
    'userContactType',
    'userContactValue',
    'userTimeZone',
    'setupCompleted'
  ],
  (result) => {
    if (chrome.runtime.lastError) {
      console.error(
        'Не удалось загрузить настройки:',
        chrome.runtime.lastError
      );

      populateTimeZones(detectTimeZone());
      return;
    }

    // Подставляем ранее сохранённые значения
    if (result.userOrganization === 'judge' || result.userOrganization === 'fbi') {
      setSelectedOrganization(result.userOrganization);
    }

    if (result.userName) {
      nameInput.value = result.userName;
    }

    if (result.userNickName) {
      nickNameInput.value = result.userNickName;
    }

    if (result.userPosition) {
      positionInput.value = result.userPosition;
    }

    if (result.userSignature) {
      signatureInput.value = result.userSignature;
    }

    setSelectedContactType(result.userContactType || 'discord');

    if (result.userContactValue) {
      contactValueInput.value = result.userContactValue;
    }

    populateTimeZones(
      result.userTimeZone || detectTimeZone()
    );

    // Проверяем, завершена ли первичная настройка
    const isConfigured =
      result.setupCompleted === true &&
      Boolean(result.userName) &&
      Boolean(result.userNickName) &&
      Boolean(result.userSignature) &&
      Boolean(result.userTimeZone) &&
      (result.userOrganization !== 'fbi' ||
        (Boolean(result.userPosition) && Boolean(result.userContactValue)));

    if (isConfigured) {
      introTitle.textContent =
        'Акрапович #Форумный уже настроен.';

      introDescription.textContent =
        'Хотите настроить заново?';

      setupSteps.hidden = true;

      introContinueButton.textContent = 'Да';
    }
  }
);


// Переход от вступления к выбору организации
introContinueButton.addEventListener('click', () => {
  showScreen(orgScreen);
});


// Переход от выбора организации к знакомству
orgContinueButton.addEventListener('click', async () => {
  if (!selectedOrganization) {
    orgStatus.textContent = 'Выберите организацию.';
    return;
  }

  orgStatus.textContent = '';

  try {
    await chrome.storage.local.set({
      userOrganization: selectedOrganization,
      setupCompleted: false
    });

    updatePositionFieldVisibility();
    showScreen(nameScreen);
  } catch (error) {
    orgStatus.textContent =
      'Не удалось сохранить выбор. Попробуйте ещё раз.';

    console.error(error);
  }
});


// Обработка знакомства
setupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearAllErrors();

  const isFbi = selectedOrganization === 'fbi';
  const userName = nameInput.value.trim();
  const userNickName = nickNameInput.value.trim();
  const userPosition = isFbi ? positionInput.value.trim() : '';
  const userSignature = signatureInput.value.trim();
  const userContactType = isFbi ? getSelectedContactType() : '';
  const userContactValue = isFbi ? contactValueInput.value.trim() : '';
  const userTimeZone = timeZoneSelect.value;

  let firstInvalidInput = null;

  if (!userName) {
    setFieldError(nameField, nameError, 'Укажите ваше имя.');
    firstInvalidInput = firstInvalidInput || nameInput;
  }

  if (!userNickName) {
    setFieldError(nickNameField, nickNameError, 'Укажите игровое имя.', nickNameHelper);
    firstInvalidInput = firstInvalidInput || nickNameInput;
  } else if (userNickName.includes('_')) {
    setFieldError(
      nickNameField,
      nickNameError,
      'Игровое имя должно быть в формате Nick Name, без нижнего подчёркивания.',
      nickNameHelper
    );
    firstInvalidInput = firstInvalidInput || nickNameInput;
  } else if (!/^\S+\s+\S+$/.test(userNickName)) {
    setFieldError(
      nickNameField,
      nickNameError,
      'Укажите имя и фамилию через пробел. Например: Padre Washington.',
      nickNameHelper
    );
    firstInvalidInput = firstInvalidInput || nickNameInput;
  }

  if (isFbi && !userPosition) {
    setFieldError(positionField, positionError, 'Укажите вашу должность.');
    firstInvalidInput = firstInvalidInput || positionInput;
  }

  if (!userSignature) {
    setFieldError(signatureField, signatureError, 'Укажите подпись.');
    firstInvalidInput = firstInvalidInput || signatureInput;
  }

  if (isFbi && !userContactValue) {
    setFieldError(
      contactValueField,
      contactValueError,
      userContactType === 'vk' ? 'Укажите ссылку на VK.' : 'Укажите ваш Discord.'
    );
    firstInvalidInput = firstInvalidInput || contactValueInput;
  }

  if (!userTimeZone) {
    setFieldError(timeZoneField, timeZoneError, 'Выберите часовой пояс.');
    firstInvalidInput = firstInvalidInput || timeZoneSelect;
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
    return;
  }

  try {
    await chrome.storage.local.set({
      userName,
      userNickName,
      userPosition,
      userSignature,
      userContactType,
      userContactValue,
      userTimeZone,

      // Для ФБР проверка прав судьи не требуется
      setupCompleted: isFbi
    });

    if (isFbi) {
      showResultScreen({
        success: true,
        title: 'Готово!',
        message: 'Эту страницу можно закрыть.'
      });
      return;
    }

    showScreen(verificationScreen);
    verificationUrlInput.focus();

  } catch (error) {
    status.textContent =
      'Не удалось сохранить данные. Попробуйте ещё раз.';

    console.error(error);
  }
});

// Проверка судейских полномочий по ссылке на свежий иск
async function verifyJudgeAccess(verificationUrl) {
  verifyButton.disabled = true;
  verificationUrlInput.disabled = true;
  verificationStatus.textContent = 'Проверяем доступ к форуму...';

  try {
    // Обход проверки прав судьи в режиме разработчика
    const devState = await chrome.storage.local.get([
      'devModeEnabled',
      'devBypassJudgeCheck'
    ]);

    if (devState.devModeEnabled === true && devState.devBypassJudgeCheck === true) {
      await chrome.storage.local.set({
        setupCompleted: true,
        judgeAccessVerifiedAt: Date.now()
      });

      showResultScreen({
        success: true,
        title: 'Готово!',
        message: 'Эту страницу можно закрыть.'
      });
      return;
    }

    const response = await fetch(verificationUrl, {
      method: 'GET',
      credentials: 'include'
    });

    const responseBody = await response.text();
    const contentType = response.headers.get('content-type') || '';

    if (!contentType.includes('text/html')) {
      throw new Error(
        `Неожиданный формат ответа: ${contentType || 'неизвестный'}`
      );
    }

    const parser = new DOMParser();
    const forumDocument = parser.parseFromString(responseBody, 'text/html');
    const html = forumDocument.documentElement;

    const template = html.dataset.template;
    const loggedIn = html.dataset.loggedIn;

    // Сценарий 1: доступ к судейской теме подтверждён
    if (template === 'gazar_judge_thread' && loggedIn === 'true') {
      try {
        await chrome.storage.local.set({
          setupCompleted: true,
          judgeAccessVerifiedAt: Date.now()
        });
      } catch (storageError) {
        console.error('Не удалось сохранить статус настройки:', storageError);

        showResultScreen({
          success: false,
          title: 'Упс!',
          message: 'Что-то пошло не так! Не удалось сохранить настройки.'
        });
        return;
      }

      showResultScreen({
        success: true,
        title: 'Готово!',
        message: 'Эту страницу можно закрыть.'
      });
      return;
    }

    // Сценарий 2: пользователь не авторизован
    if (template === 'login' || loggedIn === 'false') {
      showResultScreen({
        success: false,
        title: 'Упс!',
        message: 'Что-то пошло не так! Убедитесь, что вы авторизованы на форуме.'
      });
      return;
    }

    // Сценарий 3: авторизован, но прав недостаточно
    const blockMessage = forumDocument.querySelector('.blockMessage');

    if (
      loggedIn === 'true' &&
      blockMessage?.textContent.includes(PERMISSION_DENIED_TEXT)
    ) {
      showResultScreen({
        success: false,
        title: 'Упс!',
        message: 'Что-то пошло не так! Убедитесь, что у вас есть покрас Судьи.'
      });
      return;
    }

    // Сценарий 4: неизвестный ответ (например, устаревшая тема)
    console.warn('Неизвестный ответ форума:', {
      httpStatus: response.status,
      template,
      loggedIn,
      responseUrl: response.url
    });

    showResultScreen({
      success: false,
      title: 'Упс!',
      message: 'Что-то пошло не так! Убедитесь, что тема свежая и форум доступен.'
    });
  } catch (error) {
    console.error('Ошибка проверки судейских полномочий:', error);

    showResultScreen({
      success: false,
      title: 'Упс!',
      message: 'Что-то пошло не так! Форум недоступен.'
    });
  } finally {
    verifyButton.disabled = false;
    verificationUrlInput.disabled = false;
  }
}

// Запуск проверки по отправке формы
verificationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearFieldError(verificationUrlField, verificationUrlError);

  const rawUrl = verificationUrlInput.value.trim();

  if (!rawUrl) {
    setFieldError(
      verificationUrlField,
      verificationUrlError,
      'Вставьте ссылку на тему с судебным иском.'
    );
    verificationUrlInput.focus();
    return;
  }

  const verificationUrl = buildVerificationUrl(rawUrl);

  if (!verificationUrl) {
    setFieldError(
      verificationUrlField,
      verificationUrlError,
      'Нужна ссылка на тему форума forum.arizona-rp.com/threads/...'
    );
    verificationUrlInput.focus();
    return;
  }

  verifyJudgeAccess(verificationUrl);
});