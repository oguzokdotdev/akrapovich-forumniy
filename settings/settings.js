const DEFAULT_ACCENT = '#6750a4';
const DEFAULT_THEME = 'system';
const SIDEBAR_STORAGE_KEY = 'sidebarCollapsed';
const GITHUB_REPO = 'oguzokdotdev/akrapovich-forumniy';
const RELEASES_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
const UPDATE_CACHE_KEY = 'updateCheckCache';
const DEV_MODE_STORAGE_KEY = 'devModeEnabled';
const DEV_ALLOW_SETTINGS_KEY = 'devAllowSettings';
const DEV_BYPASS_JUDGE_CHECK_KEY = 'devBypassJudgeCheck';
const DEV_ALLOW_LAWSUIT_WORK_KEY = 'devAllowLawsuitWork';
const DEV_TAP_TARGET = 7;
const DEV_TAP_RESET_MS = 2500;
const SETUP_PAGE_URL = '../setup/setup.html';
const PROTECTED_SECTIONS = new Set(['profile', 'customization', 'quickReplies']);

const settingsLayout = document.getElementById('settingsLayout');
const brandLogoButton = document.getElementById('brandLogoButton');
const collapseSidebarButton = document.getElementById('collapseSidebarButton');
const quickRepliesNavItem = document.getElementById('quickRepliesNavItem');
const devNavItem = document.getElementById('devNavItem');

const navItems = Array.from(document.querySelectorAll('.nav-item[data-section]'));
const sections = {
  profile: document.getElementById('profileSection'),
  customization: document.getElementById('customizationSection'),
  quickReplies: document.getElementById('quickRepliesSection'),
  developer: document.getElementById('developerSection'),
  about: document.getElementById('aboutSection')
};

// Профиль
const profileForm = document.getElementById('profileForm');
const resetProfileButton = document.getElementById('resetButton');
const syncTimeZoneButton = document.getElementById('syncTimeZoneButton');
const userPositionField = document.getElementById('userPositionField');
const userContactSection = document.getElementById('userContactSection');
const contactTypeInputs = Array.from(document.querySelectorAll('input[name="userContactType"]'));
const userContactValueLabel = document.getElementById('userContactValueLabel');
const userContactValueHint = document.getElementById('userContactValueHint');
const profileFields = {
  userName: document.getElementById('userName'),
  userNickName: document.getElementById('userNickName'),
  userPosition: document.getElementById('userPosition'),
  userSignature: document.getElementById('userSignature'),
  userContactValue: document.getElementById('userContactValue'),
  userTimeZone: document.getElementById('userTimeZone')
};

// Кастомизация
const customizationForm = document.getElementById('customizationForm');
const resetThemeButton = document.getElementById('resetThemeButton');
const themeButtons = Array.from(document.querySelectorAll('.theme-option[data-theme]'));
const colorSwatches = Array.from(document.querySelectorAll('.color-swatch[data-color]'));
const customColorInput = document.getElementById('customColorInput');
const customColorHex = document.getElementById('customColorHex');
const selectedColorDot = document.getElementById('selectedColorDot');
const selectedColorName = document.getElementById('selectedColorName');
const selectedColorHex = document.getElementById('selectedColorHex');

// О расширении
const aboutLogo = document.getElementById('aboutLogo');
const aboutVersionBadge = document.getElementById('aboutVersionBadge');
const updateStatusTitle = document.getElementById('updateStatusTitle');
const updateStatusDesc = document.getElementById('updateStatusDesc');
const checkUpdateButton = document.getElementById('checkUpdateButton');
const downloadUpdateLink = document.getElementById('downloadUpdateLink');
const rerunSetupButton = document.getElementById('rerunSetupButton');

// Разработчикам
const devAllowSettingsInput = document.getElementById('devAllowSettings');
const devBypassJudgeCheckInput = document.getElementById('devBypassJudgeCheck');
const devAllowLawsuitWorkInput = document.getElementById('devAllowLawsuitWork');
const disableDevModeButton = document.getElementById('disableDevModeButton');

// Тост
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer = null;

// Состояние настройки и режима разработчика
let userOrganization = 'judge';
let isConfigured = false;
let devModeEnabled = false;
let devAllowSettings = false;
let devBypassJudgeCheck = false;
let devAllowLawsuitWork = false;
let devTapCount = 0;
let devTapTimer = null;

function getSelectedContactType() {
  const checked = contactTypeInputs.find((input) => input.checked);
  return checked?.value === 'vk' ? 'vk' : 'discord';
}

function setSelectedContactType(type) {
  const normalized = type === 'vk' ? 'vk' : 'discord';
  contactTypeInputs.forEach((input) => {
    input.checked = input.value === normalized;
  });

  if (normalized === 'vk') {
    userContactValueLabel.textContent = 'ВКонтакте';
    profileFields.userContactValue.placeholder = 'Например, https://vk.com/id123456';
    userContactValueHint.textContent = 'Ссылка на страницу ВКонтакте';
  } else {
    userContactValueLabel.textContent = 'Discord';
    profileFields.userContactValue.placeholder = 'Например, username';
    userContactValueHint.textContent = 'Имя пользователя или тег в Discord';
  }
}

contactTypeInputs.forEach((input) => {
  input.addEventListener('change', () => {
    setSelectedContactType(input.value);
  });
});

function checkIsConfigured(result) {
  return (
    result.setupCompleted === true &&
    Boolean(result.userName) &&
    Boolean(result.userNickName) &&
    Boolean(result.userSignature) &&
    Boolean(result.userTimeZone) &&
    (result.userOrganization !== 'fbi' ||
      (Boolean(result.userPosition) && Boolean(result.userContactValue)))
  );
}

function applyOrganizationUi() {
  const isFbi = userOrganization === 'fbi';
  if (userPositionField) {
    userPositionField.hidden = !isFbi;
  }
  if (userContactSection) {
    userContactSection.hidden = !isFbi;
  }
  if (quickRepliesNavItem) {
    quickRepliesNavItem.hidden = isFbi;
  }
}

function canAccessSettings() {
  return isConfigured || (devModeEnabled && devAllowSettings);
}

function redirectToSetup() {
  window.location.replace(SETUP_PAGE_URL);
}

function setDevMode(enabled) {
  devModeEnabled = Boolean(enabled);
  if (devNavItem) {
    devNavItem.hidden = !devModeEnabled;
  }
  if (!devModeEnabled) {
    devAllowSettings = false;
    devBypassJudgeCheck = false;
    devAllowLawsuitWork = false;
    if (devAllowSettingsInput) {
      devAllowSettingsInput.checked = false;
    }
    if (devBypassJudgeCheckInput) {
      devBypassJudgeCheckInput.checked = false;
    }
    if (devAllowLawsuitWorkInput) {
      devAllowLawsuitWorkInput.checked = false;
    }
  }
}

function saveDevMode(enabled) {
  setDevMode(enabled);
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    const payload = { [DEV_MODE_STORAGE_KEY]: devModeEnabled };
    if (!devModeEnabled) {
      payload[DEV_ALLOW_SETTINGS_KEY] = false;
      payload[DEV_BYPASS_JUDGE_CHECK_KEY] = false;
      payload[DEV_ALLOW_LAWSUIT_WORK_KEY] = false;
    }
    chrome.storage.local.set(payload);
  }
}

devAllowSettingsInput?.addEventListener('change', (event) => {
  devAllowSettings = event.target.checked;
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set({ [DEV_ALLOW_SETTINGS_KEY]: devAllowSettings });
  }
  showToast(
    devAllowSettings
      ? 'Настройки разблокированы'
      : 'Блокировка настроек восстановлена'
  );
});

devBypassJudgeCheckInput?.addEventListener('change', (event) => {
  devBypassJudgeCheck = event.target.checked;
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set({ [DEV_BYPASS_JUDGE_CHECK_KEY]: devBypassJudgeCheck });
  }
  showToast(
    devBypassJudgeCheck
      ? 'Обход проверки судьи включён'
      : 'Обход проверки судьи выключен'
  );
});

devAllowLawsuitWorkInput?.addEventListener('change', (event) => {
  devAllowLawsuitWork = event.target.checked;
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set({ [DEV_ALLOW_LAWSUIT_WORK_KEY]: devAllowLawsuitWork });
  }
  showToast(
    devAllowLawsuitWork
      ? 'Работа с исками без элементов управления включена'
      : 'Работа с исками без элементов управления выключена'
  );
});

function formatRemainingTaps(count) {
  if (count === 1) return '1 нажатие';
  if (count >= 2 && count <= 4) return `${count} нажатия`;
  return `${count} нажатий`;
}

function handleAboutLogoTap() {
  if (devModeEnabled) {
    showToast('Режим разработчика уже включён');
    return;
  }

  devTapCount += 1;
  clearTimeout(devTapTimer);

  if (devTapCount >= DEV_TAP_TARGET) {
    devTapCount = 0;
    saveDevMode(true);
    showToast('Режим разработчика включён');
    return;
  }

  const remaining = DEV_TAP_TARGET - devTapCount;
  if (remaining <= 4) {
    showToast(`До режима разработчика: ${formatRemainingTaps(remaining)}`);
  }

  devTapTimer = setTimeout(() => {
    devTapCount = 0;
  }, DEV_TAP_RESET_MS);
}

// Обработчик привязан к контейнеру #aboutLogo, чтобы работать и с текстом, и с <img>/<svg>
aboutLogo?.addEventListener('click', handleAboutLogoTap);

disableDevModeButton?.addEventListener('click', () => {
  saveDevMode(false);
  switchSection('about');
  history.replaceState(null, '', '#about');
  showToast('Режим разработчика отключён');
});

function getCurrentVersion() {
  if (typeof chrome !== 'undefined' && chrome.runtime?.getManifest) {
    return chrome.runtime.getManifest().version || '0.1.0';
  }
  return '0.1.0';
}

function normalizeVersion(raw) {
  return String(raw || '').trim().replace(/^v/i, '');
}

function compareVersions(a, b) {
  const partsA = normalizeVersion(a).split('.').map((n) => parseInt(n, 10) || 0);
  const partsB = normalizeVersion(b).split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < len; i += 1) {
    const valA = partsA[i] || 0;
    const valB = partsB[i] || 0;
    if (valA > valB) return 1;
    if (valA < valB) return -1;
  }
  return 0;
}

function formatCheckTime(timestamp) {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(timestamp));
  } catch {
    return '';
  }
}

function renderUpdateState(state) {
  const currentVersion = getCurrentVersion();
  if (aboutVersionBadge) {
    aboutVersionBadge.textContent = `v${currentVersion}`;
  }
  if (!state) return;

  const timeSuffix = state.checkedAt ? ` · ${formatCheckTime(state.checkedAt)}` : '';

  if (state.status === 'update_available' && state.latestVersion) {
    updateStatusTitle.textContent = `Доступно обновление v${normalizeVersion(state.latestVersion)}`;
    updateStatusDesc.textContent = `Установлена v${currentVersion}${timeSuffix}`;
    downloadUpdateLink.href = state.releaseUrl || RELEASES_PAGE_URL;
    downloadUpdateLink.hidden = false;
    return;
  }

  downloadUpdateLink.hidden = true;

  if (state.status === 'up_to_date') {
    updateStatusTitle.textContent = 'Установлена последняя версия';
    updateStatusDesc.textContent = `Актуальная сборка v${currentVersion}${timeSuffix}`;
    return;
  }

  if (state.status === 'no_releases') {
    updateStatusTitle.textContent = 'Релизы не найдены';
    updateStatusDesc.textContent = `На GitHub пока нет опубликованных релизов${timeSuffix}`;
    return;
  }

  if (state.status === 'rate_limited') {
    updateStatusTitle.textContent = 'Слишком много запросов';
    updateStatusDesc.textContent = 'Превышен лимит GitHub API — попробуй чуть позже';
    return;
  }

  if (state.status === 'error') {
    updateStatusTitle.textContent = 'Не удалось проверить';
    updateStatusDesc.textContent = 'Проверь соединение с интернетом и попробуй снова';
  }
}

async function checkForUpdates() {
  if (!checkUpdateButton) return;
  checkUpdateButton.disabled = true;
  checkUpdateButton.classList.add('is-checking');

  const currentVersion = getCurrentVersion();
  let state = {
    checkedAt: Date.now(),
    status: 'error',
    latestVersion: '',
    releaseUrl: RELEASES_PAGE_URL
  };

  try {
    const response = await fetch(RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    });

    if (response.status === 404) {
      state.status = 'no_releases';
    } else if (response.status === 403 || response.status === 429) {
      state.status = 'rate_limited';
    } else if (!response.ok) {
      state.status = 'error';
    } else {
      const data = await response.json();
      const latestVersion = normalizeVersion(data.tag_name);
      state.latestVersion = latestVersion;
      state.releaseUrl = data.html_url || RELEASES_PAGE_URL;

      if (latestVersion && compareVersions(latestVersion, currentVersion) > 0) {
        state.status = 'update_available';
      } else {
        state.status = 'up_to_date';
      }
    }
  } catch {
    state.status = 'error';
  } finally {
    checkUpdateButton.disabled = false;
    checkUpdateButton.classList.remove('is-checking');
  }

  renderUpdateState(state);

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set({ [UPDATE_CACHE_KEY]: state });
  }

  if (state.status === 'update_available') {
    showToast(`Найдено обновление v${state.latestVersion}`);
  } else if (state.status === 'up_to_date') {
    showToast('Обновлений нет');
  } else if (state.status === 'no_releases') {
    showToast('Релизов на GitHub пока нет');
  } else if (state.status === 'rate_limited') {
    showToast('Превышен лимит GitHub API');
  } else {
    showToast('Не удалось проверить обновления');
  }
}

checkUpdateButton?.addEventListener('click', checkForUpdates);

rerunSetupButton?.addEventListener('click', () => {
  window.location.href = SETUP_PAGE_URL;
});

function getSystemTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

function getAllTimeZones() {
  const systemTz = getSystemTimeZone();
  if (typeof Intl.supportedValuesOf === 'function') {
    try {
      const list = Intl.supportedValuesOf('timeZone');
      if (Array.isArray(list) && list.length > 0) {
        return list.includes(systemTz) ? list : [systemTz, ...list];
      }
    } catch {
      // fallback below
    }
  }
  return [systemTz, 'UTC'];
}

function ensureTimeZoneOption(tz) {
  if (!tz) return;
  const select = profileFields.userTimeZone;
  const exists = Array.from(select.options).some((opt) => opt.value === tz);
  if (exists) return;

  const option = document.createElement('option');
  option.value = tz;
  option.textContent = tz;
  select.appendChild(option);
}

function populateTimeZones(selectedTz) {
  const select = profileFields.userTimeZone;
  const zones = getAllTimeZones();
  const fragment = document.createDocumentFragment();

  zones.forEach((tz) => {
    const option = document.createElement('option');
    option.value = tz;
    option.textContent = tz;
    fragment.appendChild(option);
  });

  select.innerHTML = '';
  select.appendChild(fragment);

  const targetTz = selectedTz || getSystemTimeZone();
  ensureTimeZoneOption(targetTz);
  select.value = targetTz;
}

let savedProfile = {
  userName: profileFields.userName.value,
  userNickName: profileFields.userNickName.value,
  userPosition: profileFields.userPosition.value,
  userSignature: profileFields.userSignature.value,
  userContactType: 'discord',
  userContactValue: '',
  userTimeZone: getSystemTimeZone()
};

let savedTheme = {
  themeMode: DEFAULT_THEME,
  accentColor: DEFAULT_ACCENT
};

let currentTheme = DEFAULT_THEME;
let currentAccent = DEFAULT_ACCENT;

// Первоначальное заполнение часовых поясов и версии
populateTimeZones(savedProfile.userTimeZone);
renderUpdateState(null);

// Сворачивание боковой панели
function setSidebarCollapsed(collapsed) {
  settingsLayout.classList.toggle('sidebar-collapsed', collapsed);
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

collapseSidebarButton?.addEventListener('click', () => {
  setSidebarCollapsed(true);
});

brandLogoButton?.addEventListener('click', () => {
  if (settingsLayout.classList.contains('sidebar-collapsed')) {
    setSidebarCollapsed(false);
  }
});

try {
  if (localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1') {
    setSidebarCollapsed(true);
  }
} catch {
  // ignore storage errors
}

function showToast(message) {
  toastText.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

// Синхронизация с системным часовым поясом
syncTimeZoneButton?.addEventListener('click', () => {
  const systemTz = getSystemTimeZone();
  ensureTimeZoneOption(systemTz);
  profileFields.userTimeZone.value = systemTz;

  syncTimeZoneButton.classList.remove('is-syncing');
  void syncTimeZoneButton.offsetWidth;
  syncTimeZoneButton.classList.add('is-syncing');

  showToast(`Часовой пояс: ${systemTz}`);
});

function switchSection(sectionId) {
  if (PROTECTED_SECTIONS.has(sectionId) && !canAccessSettings()) {
    redirectToSetup();
    return false;
  }

  const isLockedDev = sectionId === 'developer' && !devModeEnabled;
  const isHiddenQuickReplies = sectionId === 'quickReplies' && userOrganization === 'fbi';
  const fallback = canAccessSettings() ? 'profile' : 'about';
  const target = sections[sectionId] && !isLockedDev && !isHiddenQuickReplies ? sectionId : fallback;

  navItems.forEach((item) => {
    const isActive = item.dataset.section === target;
    item.classList.toggle('active', isActive);
    if (isActive) {
      item.setAttribute('aria-current', 'page');
    } else {
      item.removeAttribute('aria-current');
    }
  });

  Object.entries(sections).forEach(([id, el]) => {
    el.hidden = id !== target;
  });

  return true;
}

navItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    const id = item.dataset.section;
    if (switchSection(id)) {
      history.replaceState(null, '', `#${id}`);
    }
  });
});

function isDarkActive(mode) {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function normalizeHex(value) {
  const clean = String(value || '').trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{6}$/.test(clean)) return `#${clean}`;
  return null;
}

function getContrastText(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#1c1b1f' : '#ffffff';
}

function applyTheme(mode) {
  currentTheme = mode;
  const dark = isDarkActive(mode);

  document.body.classList.toggle('dark', dark);
  document.body.classList.toggle('light', !dark);

  themeButtons.forEach((btn) => {
    const isActive = btn.dataset.theme === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  applyAccent(currentAccent);
}

function applyAccent(hex) {
  const normalized = normalizeHex(hex) || DEFAULT_ACCENT;
  currentAccent = normalized;

  const dark = isDarkActive(currentTheme);
  const root = document.documentElement;

  if (normalized === DEFAULT_ACCENT) {
    [
      '--primary',
      '--on-primary',
      '--primary-container',
      '--on-primary-container',
      '--secondary-container',
      '--on-secondary-container'
    ].forEach((prop) => root.style.removeProperty(prop));
  } else {
    const primary = dark ? `color-mix(in srgb, ${normalized} 72%, white)` : normalized;
    const onPrimary = dark ? '#1c1b1f' : getContrastText(normalized);
    const container = dark
      ? `color-mix(in srgb, ${normalized} 32%, #1d1b20)`
      : `color-mix(in srgb, ${normalized} 18%, white)`;
    const onContainer = dark ? `color-mix(in srgb, ${normalized} 30%, white)` : `color-mix(in srgb, ${normalized} 75%, black)`;

    root.style.setProperty('--primary', primary);
    root.style.setProperty('--on-primary', onPrimary);
    root.style.setProperty('--primary-container', container);
    root.style.setProperty('--on-primary-container', onContainer);
    root.style.setProperty('--secondary-container', container);
    root.style.setProperty('--on-secondary-container', onContainer);
  }

  let matchedName = 'Свой цвет';
  colorSwatches.forEach((swatch) => {
    const isActive = swatch.dataset.color.toLowerCase() === normalized;
    swatch.classList.toggle('active', isActive);
    swatch.setAttribute('aria-checked', String(isActive));
    if (isActive) {
      matchedName = swatch.dataset.name;
    }
  });

  customColorInput.value = normalized;
  customColorHex.value = normalized.slice(1).toUpperCase();
  selectedColorDot.style.background = normalized;
  selectedColorName.textContent = matchedName;
  selectedColorHex.textContent = normalized.toUpperCase();
}

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

colorSwatches.forEach((swatch) => {
  swatch.addEventListener('click', () => applyAccent(swatch.dataset.color));
});

customColorInput.addEventListener('input', (event) => {
  applyAccent(event.target.value);
});

customColorHex.addEventListener('input', (event) => {
  const cleaned = event.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6);
  event.target.value = cleaned.toUpperCase();
  if (cleaned.length === 6) {
    applyAccent(`#${cleaned}`);
  }
});

// Загрузка из chrome.storage.local
function fillProfileForm(data) {
  profileFields.userName.value = data.userName ?? '';
  profileFields.userNickName.value = data.userNickName ?? '';
  profileFields.userPosition.value = data.userPosition ?? '';
  profileFields.userSignature.value = data.userSignature ?? '';
  setSelectedContactType(data.userContactType || 'discord');
  profileFields.userContactValue.value = data.userContactValue ?? '';
  const tz = data.userTimeZone || getSystemTimeZone();
  ensureTimeZoneOption(tz);
  profileFields.userTimeZone.value = tz;
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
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
      'setupCompleted',
      'themeMode',
      'accentColor',
      UPDATE_CACHE_KEY,
      DEV_MODE_STORAGE_KEY,
      DEV_ALLOW_SETTINGS_KEY,
      DEV_BYPASS_JUDGE_CHECK_KEY,
      DEV_ALLOW_LAWSUIT_WORK_KEY
    ],
    (result) => {
      if (chrome.runtime.lastError) {
        console.error('Не удалось загрузить настройки:', chrome.runtime.lastError);
        return;
      }

      userOrganization = result.userOrganization === 'fbi' ? 'fbi' : 'judge';
      applyOrganizationUi();

      isConfigured = checkIsConfigured(result);
      devAllowSettings = Boolean(result[DEV_ALLOW_SETTINGS_KEY]);
      devBypassJudgeCheck = Boolean(result[DEV_BYPASS_JUDGE_CHECK_KEY]);
      devAllowLawsuitWork = Boolean(result[DEV_ALLOW_LAWSUIT_WORK_KEY]);
      setDevMode(result[DEV_MODE_STORAGE_KEY]);

      if (devAllowSettingsInput) {
        devAllowSettingsInput.checked = devModeEnabled && devAllowSettings;
      }

      if (devBypassJudgeCheckInput) {
        devBypassJudgeCheckInput.checked = devModeEnabled && devBypassJudgeCheck;
      }

      if (devAllowLawsuitWorkInput) {
        devAllowLawsuitWorkInput.checked = devModeEnabled && devAllowLawsuitWork;
      }

      const currentHash = window.location.hash.replace('#', '');
      if (!currentHash || PROTECTED_SECTIONS.has(currentHash)) {
        if (!canAccessSettings()) {
          redirectToSetup();
          return;
        }
      } else if (!sections[currentHash] && !canAccessSettings()) {
        redirectToSetup();
        return;
      }

      savedProfile = {
        userName: result.userName ?? '',
        userNickName: result.userNickName ?? '',
        userPosition: result.userPosition ?? '',
        userSignature: result.userSignature ?? '',
        userContactType: result.userContactType || 'discord',
        userContactValue: result.userContactValue ?? '',
        userTimeZone: result.userTimeZone || getSystemTimeZone()
      };
      populateTimeZones(savedProfile.userTimeZone);
      fillProfileForm(savedProfile);

      savedTheme = {
        themeMode: result.themeMode || DEFAULT_THEME,
        accentColor: normalizeHex(result.accentColor) || DEFAULT_ACCENT
      };
      applyTheme(savedTheme.themeMode);
      applyAccent(savedTheme.accentColor);

      if (result[UPDATE_CACHE_KEY]) {
        renderUpdateState(result[UPDATE_CACHE_KEY]);
      }

      if (currentHash === 'developer') {
        switchSection(devModeEnabled ? 'developer' : canAccessSettings() ? 'profile' : 'about');
      } else if (currentHash && sections[currentHash]) {
        switchSection(currentHash);
      } else {
        switchSection('profile');
      }
    }
  );
} else {
  applyTheme(DEFAULT_THEME);
  applyAccent(DEFAULT_ACCENT);
}

// Отслеживаем ручную смену хэша в адресной строке
window.addEventListener('hashchange', () => {
  const nextHash = window.location.hash.replace('#', '');
  if (!nextHash) {
    if (!canAccessSettings()) {
      redirectToSetup();
      return;
    }
    switchSection('profile');
    return;
  }
  switchSection(nextHash);
});

// Сохранение / отмена профиля
profileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const payload = {
    userName: profileFields.userName.value.trim(),
    userNickName: profileFields.userNickName.value.trim(),
    userSignature: profileFields.userSignature.value.trim(),
    userTimeZone: profileFields.userTimeZone.value
  };

  if (userOrganization === 'fbi') {
    payload.userPosition = profileFields.userPosition.value.trim();
    payload.userContactType = getSelectedContactType();
    payload.userContactValue = profileFields.userContactValue.value.trim();
  }

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set(payload, () => {
      if (chrome.runtime.lastError) {
        console.error('Ошибка сохранения:', chrome.runtime.lastError);
        return;
      }
      savedProfile = { ...savedProfile, ...payload };
      showToast('Личная информация сохранена');
    });
  } else {
    savedProfile = { ...savedProfile, ...payload };
    showToast('Личная информация сохранена');
  }
});

resetProfileButton.addEventListener('click', () => {
  fillProfileForm(savedProfile);
});

// Сохранение / сброс кастомизации
customizationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const payload = {
    themeMode: currentTheme,
    accentColor: currentAccent
  };

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set(payload, () => {
      if (chrome.runtime.lastError) {
        console.error('Ошибка сохранения:', chrome.runtime.lastError);
        return;
      }
      savedTheme = payload;
      showToast('Оформление сохранено');
    });
  } else {
    savedTheme = payload;
    showToast('Оформление сохранено');
  }
});

resetThemeButton.addEventListener('click', () => {
  savedTheme = {
    themeMode: DEFAULT_THEME,
    accentColor: DEFAULT_ACCENT
  };
  applyTheme(DEFAULT_THEME);
  applyAccent(DEFAULT_ACCENT);
});

// Обновлять при смене системной темы, если выбран режим "Системная"
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (currentTheme === 'system') {
    applyTheme('system');
  }
});