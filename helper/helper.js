(() => {
  if (document.getElementById('akrapovich-helper-host')) return;

  const fontUrl = chrome.runtime.getURL('libs/material-symbols-outlined.woff2');
  const beerCssUrl = chrome.runtime.getURL('libs/beer.min.css');
  const helperCssUrl = chrome.runtime.getURL('helper/helper.css');

  if (!document.getElementById('akrapovich-icons-font')) {
    const fontStyle = document.createElement('style');
    fontStyle.id = 'akrapovich-icons-font';
    fontStyle.textContent = `
      @font-face {
        font-family: 'Material Symbols Outlined';
        font-style: normal;
        font-weight: 100 700;
        src: url('${fontUrl}') format('woff2');
      }
    `;
    document.head.appendChild(fontStyle);
  }

  const tasks = [
    'Браться за новые дела',
    'Выносить постановления',
    'Запрашивать пояснения',
    'Сортировать дела',
    'Следить за исполнением наказаний',
    'Подписывать отчёты',
    'Штамповать ордера'
  ];

  const formatClaimTitle = (rawTitle) => {
    const clean = rawTitle.trim();
    return clean.length > 27 ? `${clean.slice(0, 27)}...` : clean;
  };

  const createClaimCardHTML = (index, rawTitle, href) => {
    const displayTitle = formatClaimTitle(rawTitle);
    return `
      <div class="claim-card">
        <div class="claim-index">${index}</div>
        <div class="claim-title" title="${rawTitle}">${displayTitle}</div>
        <a class="claim-open-btn" href="${href}" title="Перейти к иску">
          <i class="md-icon">visibility</i>
        </a>
      </div>
    `;
  };

  const scanFreeLawsuits = () => {
    const threadNodes = document.querySelectorAll('.js-threadList .structItem--thread');
    const freeClaims = [];

    const busyPrefixes = ['на рассмотрении', 'рассмотрено', 'отказано', 'правила', 'важно'];

    threadNodes.forEach((thread) => {
      if (thread.querySelector('.structItem-status--sticky')) return;
      if (thread.querySelector('.structItem-status--locked')) return;

      const prefixEl = thread.querySelector('.structItem-title .label');
      if (prefixEl) {
        const prefixText = prefixEl.textContent.trim().toLowerCase();
        if (busyPrefixes.some((p) => prefixText.includes(p))) return;
      }

      const repliesEl = thread.querySelector('.structItem-cell--meta dl:first-child dd');
      const repliesCount = repliesEl ? parseInt(repliesEl.textContent.trim(), 10) || 0 : 0;

      if (repliesCount > 0) {
        const author = (thread.getAttribute('data-author') || '').trim().toLowerCase();
        const latestUserEl = thread.querySelector('.structItem-cell--latest .username');
        const latestAuthor = latestUserEl ? latestUserEl.textContent.trim().toLowerCase() : '';

        if (!author || !latestAuthor || author !== latestAuthor) {
          return;
        }
      }

      const linkEl = thread.querySelector('.structItem-title a[data-tp-primary="on"]');
      if (!linkEl) return;

      freeClaims.push({
        title: linkEl.textContent.trim(),
        href: linkEl.href
      });
    });

    return freeClaims;
  };

  const getCleanThreadTitle = () => {
    const h1 = document.querySelector('h1.p-title-value');
    if (!h1) return document.title;

    const clone = h1.cloneNode(true);
    clone.querySelectorAll('.label, .labelLink').forEach((el) => el.remove());
    return clone.textContent.trim();
  };

  const host = document.createElement('div');
  host.id = 'akrapovich-helper-host';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  shadow.innerHTML = `
    <link rel="stylesheet" href="${beerCssUrl}">
    <link rel="stylesheet" href="${helperCssUrl}">

    <div class="akrapovich-wrapper ${isDark ? 'dark' : 'light'}" id="akrapovichWrapper">
      <div class="akrapovich-stick" id="akrapovichStick" title="Акрапович #Форумный (клик — открыть, тянуть — двигать)">
        <div class="stick-arrow">
          <i>chevron_left</i>
        </div>
        <div class="stick-letters">
          <span>А</span>
          <span>К</span>
          <span>Р</span>
          <span>А</span>
        </div>
      </div>

      <div class="akrapovich-panel" id="akrapovichPanel">
        <div class="panel-header">
          <div class="panel-title" id="panelTitle">Акрапович #Форумный</div>
        </div>

        <div class="panel-divider"></div>

        <div class="panel-body" id="panelBody" hidden></div>

        <div class="setup-screen" id="setupScreen" hidden>
          <div class="setup-capabilities">
            <div class="setup-ready-label">Акрапович уже готов:</div>
            <div class="setup-rotator" id="taskRotator">${tasks[0]}</div>
          </div>

          <button type="button" class="setup-btn" id="openSetupBtn">
            <span>Настроить</span>
            <i class="md-icon">arrow_forward</i>
          </button>
        </div>
      </div>
    </div>
  `;

  const wrapper = shadow.getElementById('akrapovichWrapper');
  const stick = shadow.getElementById('akrapovichStick');
  const titleEl = shadow.getElementById('panelTitle');
  const panelBody = shadow.getElementById('panelBody');
  const setupScreen = shadow.getElementById('setupScreen');
  const rotator = shadow.getElementById('taskRotator');

  const updatePanelContext = (userName) => {
    const isLawsuitsSection = window.location.pathname.includes('/forums/3395');
    const isJudgeLawsuitThread =
      window.location.pathname.includes('/threads/') &&
      Boolean(document.querySelector('[name^="gazar_judge_"]'));

    if (isJudgeLawsuitThread) {
      titleEl.textContent = getCleanThreadTitle();
      panelBody.innerHTML = '';
      return;
    }

    if (isLawsuitsSection) {
      titleEl.textContent = `Привет, ${userName}! Свободные иски:`;
      const freeClaims = scanFreeLawsuits();

      if (freeClaims.length === 0) {
        panelBody.innerHTML = `
          <div style="opacity: 0.7; font-size: 14px; text-align: center; margin: auto;">
            Свободных исков на этой странице сейчас нет.
          </div>
        `;
        return;
      }

      panelBody.innerHTML = freeClaims
        .map((item, i) => createClaimCardHTML(i + 1, item.title, item.href))
        .join('');
      return;
    }

    titleEl.textContent = `Привет, ${userName}!`;
    panelBody.innerHTML = `
      <div style="opacity: 0.7; font-size: 14px; text-align: center; margin: auto;">
        Откройте раздел «Судебные иски» или тему с иском.
      </div>
    `;
  };

  let savedUserName = '';

  chrome.storage.local.get(['setupCompleted', 'userName'], (result) => {
    if (result.setupCompleted && result.userName) {
      savedUserName = result.userName;
      panelBody.hidden = false;
      setupScreen.hidden = true;
      updatePanelContext(savedUserName);
    } else {
      titleEl.textContent = 'Акрапович #Форумный';
      panelBody.hidden = true;
      setupScreen.hidden = false;
    }
  });

  let currentIndex = 0;
  setInterval(() => {
    if (setupScreen.hidden) return;

    rotator.classList.add('fade-out');
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % tasks.length;
      rotator.textContent = tasks[currentIndex];
      rotator.classList.remove('fade-out');
    }, 400);
  }, 2400);

  const getClampBounds = () => {
    const viewportHeight = window.innerHeight;
    const totalHeight = wrapper.offsetHeight || 360;
    const edgeMargin = 16;

    const minBottom = edgeMargin;
    const maxBottom = Math.max(edgeMargin, viewportHeight - totalHeight - edgeMargin);

    return { minBottom, maxBottom };
  };

  const applyClampedBottom = (desiredBottom) => {
    const { minBottom, maxBottom } = getClampBounds();
    const clamped = Math.max(minBottom, Math.min(desiredBottom, maxBottom));
    wrapper.style.bottom = `${clamped}px`;
    return clamped;
  };

  applyClampedBottom(16);

  chrome.storage.local.get(['stickBottom'], (res) => {
    if (typeof res.stickBottom === 'number') {
      applyClampedBottom(res.stickBottom);
    }
  });

  window.addEventListener('resize', () => {
    const currentBottom = parseFloat(wrapper.style.bottom) || 16;
    applyClampedBottom(currentBottom);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    wrapper.classList.toggle('dark', e.matches);
    wrapper.classList.toggle('light', !e.matches);
  });

  let isPointerDown = false;
  let hasMoved = false;
  let startY = 0;
  let startBottom = 0;

  stick.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isPointerDown = true;
    hasMoved = false;
    startY = e.clientY;
    startBottom = parseFloat(wrapper.style.bottom) || 16;
    stick.setPointerCapture(e.pointerId);
  });

  stick.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const deltaY = startY - e.clientY;

    if (Math.abs(deltaY) > 5) {
      hasMoved = true;
      wrapper.classList.add('is-dragging');
    }

    if (hasMoved) {
      applyClampedBottom(startBottom + deltaY);
    }
  });

  const endDrag = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    stick.releasePointerCapture(e.pointerId);
    wrapper.classList.remove('is-dragging');

    if (hasMoved) {
      const savedBottom = parseFloat(wrapper.style.bottom) || 16;
      chrome.storage.local.set({ stickBottom: savedBottom });
    } else {
      const willOpen = !wrapper.classList.contains('is-open');
      wrapper.classList.toggle('is-open');
      if (willOpen && !panelBody.hidden) {
        updatePanelContext(savedUserName);
      }
    }
  };

  stick.addEventListener('pointerup', endDrag);
  stick.addEventListener('pointercancel', endDrag);

  shadow.getElementById('openSetupBtn').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'openSetup' });
  });
})();
