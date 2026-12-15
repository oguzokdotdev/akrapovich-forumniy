const tasks = [
  'Браться за новые дела',
  'Выносить постановления',
  'Запрашивать пояснения',
  'Сортировать дела',
  'Следить за исполнением наказаний',
  'Подписывать отчёты',
  'Штамповать ордера'
];

const welcomeScreen = document.getElementById('welcomeScreen');
const appScreens = document.getElementById('appScreens');

const homeScreen = document.getElementById('homeScreen');
const settingsScreen = document.getElementById('settingsScreen');

const rotator = document.getElementById('taskRotator');
const startButton = document.getElementById('startButton');
const githubButton = document.getElementById('githubButton');
const settingsButton = document.getElementById('settingsButton');

const greeting = document.getElementById('greeting');

const settingsForm = document.getElementById('settingsForm');
const settingsUserNameInput = document.getElementById('settingsUserName');
const settingsUserNickNameInput = document.getElementById('settingsUserNickName');
const settingsUserTimeZoneSelect = document.getElementById('settingsUserTimeZone');
const syncTimeZoneButton = document.getElementById('syncTimeZoneButton');
const settingsStatus = document.getElementById('settingsStatus');

const LAWSUITS_FORUM_URL = 'https://forum.arizona-rp.com/forums/3395/';
const GITHUB_URL = 'https://github.com/oguzokdotdev/akrapovich-forumniy/';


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
  const targetTimeZone = selectedTimeZone || detectTimeZone();

  let timeZones = [];

  if (typeof Intl.supportedValuesOf === 'function') {
    timeZones = Intl.supportedValuesOf('timeZone');
  }

  if (!timeZones.includes(targetTimeZone)) {
    timeZones.push(targetTimeZone);
  }

  if (!timeZones.includes('UTC')) {
    timeZones.push('UTC');
  }

  timeZones.sort((a, b) => a.localeCompare(b));

  settingsUserTimeZoneSelect.replaceChildren();

  timeZones.forEach((timeZone) => {
    const option = document.createElement('option');

    option.value = timeZone;
    option.textContent = timeZone;
    option.selected = timeZone === targetTimeZone;

    settingsUserTimeZoneSelect.appendChild(option);
  });
}


// Показываем первоначальный экран
function showWelcomeScreen() {
  welcomeScreen.hidden = false;
  appScreens.hidden = true;
}


// Текущий экран и состояние переключения
let currentView = homeScreen;
let isTransitioning = false;


// Показываем домашний экран после настройки
function showHomeScreen(settings) {
  welcomeScreen.hidden = true;
  appScreens.hidden = false;

  greeting.textContent = `Привет, ${settings.userName}!`;

  settingsUserNameInput.value = settings.userName || '';
  settingsUserNickNameInput.value = settings.userNickName || '';
  populateTimeZones(settings.userTimeZone || detectTimeZone());

  currentView = homeScreen;
  homeScreen.hidden = false;
  homeScreen.classList.add('active');

  settingsScreen.hidden = true;
  settingsScreen.classList.remove('active');

  updateSettingsButton();
}


// Обновляем иконку и подпись кнопки-переключателя
function updateSettingsButton() {
  const icon = settingsButton.querySelector('.material-icon');

  if (currentView === homeScreen) {
    icon.textContent = 'settings';
    settingsButton.setAttribute('aria-label', 'Открыть настройки');
    settingsButton.title = 'Настройки';
  } else {
    icon.textContent = 'arrow_back';
    settingsButton.setAttribute('aria-label', 'Вернуться в главное меню');
    settingsButton.title = 'Главное меню';
  }
}


// Плавное переключение экранов
function switchView(targetView) {
  if (isTransitioning || targetView === currentView) {
    return;
  }

  isTransitioning = true;
  settingsStatus.textContent = '';

  const previousView = currentView;

  targetView.hidden = false;
  void targetView.offsetWidth;

  previousView.classList.remove('active');
  targetView.classList.add('active');

  currentView = targetView;
  updateSettingsButton();

  setTimeout(() => {
    previousView.hidden = true;
    isTransitioning = false;
  }, 220);
}


// Переключатель главного меню и настроек
settingsButton.addEventListener('click', () => {
  const targetView =
    currentView === homeScreen
      ? settingsScreen
      : homeScreen;

  switchView(targetView);
});


// Синхронизация часового пояса с браузером
syncTimeZoneButton.addEventListener('click', () => {
  const browserTimeZone = detectTimeZone();

  populateTimeZones(browserTimeZone);
  settingsStatus.textContent = `Выбран пояс браузера: ${browserTimeZone}`;
});


// Сохранение настроек
settingsForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const userName = settingsUserNameInput.value.trim();
  const userNickName = settingsUserNickNameInput.value.trim();
  const userTimeZone = settingsUserTimeZoneSelect.value;

  if (!userName || !userNickName || !userTimeZone) {
    settingsStatus.textContent = 'Пожалуйста, заполните все поля.';
    return;
  }

  if (userNickName.includes('_')) {
    settingsStatus.textContent =
      'Игровое имя должно быть без нижнего подчёркивания.';

    settingsUserNickNameInput.focus();
    return;
  }

  if (!/^\S+\s+\S+$/.test(userNickName)) {
    settingsStatus.textContent =
      'Укажите имя и фамилию через пробел. Например: Padre Washington.';

    settingsUserNickNameInput.focus();
    return;
  }

  try {
    await chrome.storage.local.set({
      userName,
      userNickName,
      userTimeZone
    });

    greeting.textContent = `Привет, ${userName}!`;
    settingsStatus.textContent = 'Настройки сохранены.';
  } catch (error) {
    settingsStatus.textContent = 'Не удалось сохранить настройки.';
    console.error(error);
  }
});


// Загружаем состояние расширения
chrome.storage.local.get(
  ['setupCompleted', 'userName', 'userNickName', 'userTimeZone'],
  (result) => {
    if (chrome.runtime.lastError) {
      console.error(
        'Не удалось загрузить настройки:',
        chrome.runtime.lastError
      );

      showWelcomeScreen();
      return;
    }

    if (result.setupCompleted && result.userName) {
      showHomeScreen(result);
    } else {
      showWelcomeScreen();
    }
  }
);


// Ротация задач на первоначальном экране
let currentIndex = 0;

if (rotator) {
  setInterval(() => {
    if (welcomeScreen.hidden) {
      return;
    }

    rotator.classList.add('fade-out');

    setTimeout(() => {
      currentIndex = (currentIndex + 1) % tasks.length;
      rotator.textContent = tasks[currentIndex];
      rotator.classList.remove('fade-out');
    }, 400);
  }, 2400);
}


// Кнопка первоначальной настройки
if (startButton) {
  startButton.addEventListener('click', () => {
    chrome.tabs.create({
      url: chrome.runtime.getURL('setup/setup.html')
    });
  });
}

// Кнпока "Судебные иски"
document.getElementById('lawsuitsButton').addEventListener('click', () => {
  chrome.tabs.create({ url: LAWSUITS_FORUM_URL });
});

// Кнопка "GitHub"
githubButton.addEventListener('click', () => {
  chrome.tabs.create({ url: GITHUB_URL });
});


// Заглушки для кнопок главного меню
document.getElementById('lawsuitsButton').addEventListener('click', () => {});
document.getElementById('myLawsuitsButton').addEventListener('click', () => {});
document.getElementById('penaltiesButton').addEventListener('click', () => {});
githubButton.addEventListener('click', () => {});