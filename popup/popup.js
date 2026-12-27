const tasks = [
  'Браться за новые дела',
  'Составлять федеральные дела',
  'Выносить постановления',
  'Передавать дела в суд',
  'Запрашивать пояснения',
  'Изменять статус дел',
  'Сортировать дела',
  'Следить за исполнением наказаний',
  'Подписывать отчёты',
  'Штамповать ордера'
];

const welcomeScreen = document.getElementById('welcomeScreen');
const appScreens = document.getElementById('appScreens');

const rotator = document.getElementById('taskRotator');
const startButton = document.getElementById('startButton');
const githubButton = document.getElementById('githubButton');
const settingsButton = document.getElementById('settingsButton');
const telegramButton = document.getElementById('telegramButton');
const bureauArchiveButton = document.getElementById('bureauArchiveButton');
const lawsuitsButton = document.getElementById('lawsuitsButton');
const myLawsuitsButton = document.getElementById('myLawsuitsButton');
const myLawsuitsTitle = document.getElementById('myLawsuitsTitle');
const penaltiesButton = document.getElementById('penaltiesButton');

const greeting = document.getElementById('greeting');

const LAWSUITS_FORUM_URL = 'https://forum.arizona-rp.com/forums/3395/';
const BUREAU_ARCHIVE_URL = 'https://forum.arizona-rp.com/forums/1532/';
const GITHUB_URL = 'https://github.com/oguzokdotdev/akrapovich-forumniy/';
const TELEGRAM_URL = 'https://t.me/akrapovich_forumniy';


function showWelcomeScreen() {
  welcomeScreen.hidden = false;
  appScreens.hidden = true;
}

function showHomeScreen(settings) {
  const isFbi = settings.userOrganization === 'fbi';

  welcomeScreen.hidden = true;
  appScreens.hidden = false;
  bureauArchiveButton.hidden = !isFbi;
  myLawsuitsTitle.textContent = isFbi ? 'Мои дела' : 'Мои иски';
  penaltiesButton.hidden = isFbi;
  greeting.textContent = `Привет, ${settings.userName}!`;
}

// Загружаем состояние расширения
chrome.storage.local.get(
  ['setupCompleted', 'userName', 'userOrganization'],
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
    }, 320);
  }, 2400);
}


// Кнопка первоначальной настройки
startButton.addEventListener('click', () => {
  chrome.tabs.create({
    url: chrome.runtime.getURL('setup/setup.html')
  });
});

// Кнопка "Настройки"
settingsButton.addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

// Кнопка "Архив Бюро" (ФБР)
bureauArchiveButton.addEventListener('click', () => {
  chrome.tabs.create({ url: BUREAU_ARCHIVE_URL });
});

// Кнопка "Судебные иски"
lawsuitsButton.addEventListener('click', () => {
  chrome.tabs.create({ url: LAWSUITS_FORUM_URL });
});

// Кнопка "GitHub"
githubButton.addEventListener('click', () => {
  chrome.tabs.create({ url: GITHUB_URL });
});

// Кнопка "Telegram"
telegramButton.addEventListener('click', () => {
  chrome.tabs.create({ url: TELEGRAM_URL });
});

// Заглушки для остальных кнопок главного меню
myLawsuitsButton.addEventListener('click', () => {});
penaltiesButton.addEventListener('click', () => {});