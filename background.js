const GITHUB_REPO = 'oguzokdotdev/akrapovich-forumniy';
const RELEASES_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
const UPDATE_CACHE_KEY = 'updateCheckCache';
const AUTO_CHECK_INTERVAL_MS = 5 * 60 * 60 * 1000; // 5 часов

let inFlightUpdateCheck = null;

function getCurrentVersion() {
  return chrome.runtime.getManifest().version || '0.0.1';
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

function updateActionBadge(state) {
  if (!chrome.action?.setBadgeText) return;

  if (state?.status === 'update_available') {
    chrome.action.setBadgeBackgroundColor({ color: '#6750a4' });
    chrome.action.setBadgeText({ text: '!' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

function readCachedState() {
  return new Promise((resolve) => {
    chrome.storage.local.get([UPDATE_CACHE_KEY], (result) => {
      resolve(result?.[UPDATE_CACHE_KEY] || null);
    });
  });
}

function saveCachedState(state) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [UPDATE_CACHE_KEY]: state }, () => resolve(state));
  });
}

async function performUpdateCheck() {
  const currentVersion = getCurrentVersion();
  const state = {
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
  }

  await saveCachedState(state);
  updateActionBadge(state);
  return state;
}

async function checkForUpdates({ force = false } = {}) {
  if (!force) {
    const cached = await readCachedState();
    const isFresh =
      cached &&
      typeof cached.checkedAt === 'number' &&
      Date.now() - cached.checkedAt < AUTO_CHECK_INTERVAL_MS;

    if (isFresh) {
      updateActionBadge(cached);
      return cached;
    }
  }

  if (!inFlightUpdateCheck) {
    inFlightUpdateCheck = performUpdateCheck().finally(() => {
      inFlightUpdateCheck = null;
    });
  }

  return inFlightUpdateCheck;
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.action?.setBadgeText?.({ text: '' });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.action === 'openSetup') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('setup/setup.html')
    });
    return false;
  }

  if (message?.action === 'openSettingsAbout') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('settings/settings.html#about')
    });
    return false;
  }

  if (message?.action === 'checkUpdates') {
    checkForUpdates({ force: Boolean(message.force) })
      .then((state) => sendResponse(state))
      .catch(() => {
        sendResponse({
          checkedAt: Date.now(),
          status: 'error',
          latestVersion: '',
          releaseUrl: RELEASES_PAGE_URL
        });
      });
    return true;
  }

  return false;
});