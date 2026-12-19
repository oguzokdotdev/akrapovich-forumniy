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

  const lawsuitActions = [
    { id: 'take', label: 'Взять в работу', icon: 'cases' },
    { id: 'proceedings', label: 'Судопроизводство', icon: 'account_balance' },
    { id: 'close', label: 'Вынести постановление', icon: 'gavel' }
  ];

  const proceedingsActions = [
    { id: 'request_explanation', label: 'Запросить пояснения', icon: 'photo_camera' },
    { id: 'schedule_hearing', label: 'Назначить судебное заседание', icon: 'groups' }
  ];

  const escapeAttr = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const resolveTimeZone = (timeZone) => {
    if (timeZone) {
      try {
        Intl.DateTimeFormat(undefined, { timeZone });
        return timeZone;
      } catch (e) {
        // Если сохранённый пояс некорректен, откатываемся на системный
      }
    }
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch (e) {
      return 'UTC';
    }
  };

  const getTodayFormattedDate = (timeZone) => {
    const tz = resolveTimeZone(timeZone);
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).formatToParts(new Date());

      const day = parts.find((p) => p.type === 'day')?.value || '01';
      const month = parts.find((p) => p.type === 'month')?.value || '01';
      const year = parts.find((p) => p.type === 'year')?.value || String(new Date().getFullYear());
      return `${day}.${month}.${year}`;
    } catch (e) {
      const now = new Date();
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      return `${day}.${month}.${now.getFullYear()}`;
    }
  };

  const getDefaultResponseHours = (timeZone) => {
    const tz = resolveTimeZone(timeZone);
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        hour12: false
      }).formatToParts(new Date());

      const rawHour = parseInt(parts.find((p) => p.type === 'hour')?.value || '12', 10);
      const hour = rawHour === 24 ? 0 : rawHour;

      // Ночной период по трудовому законодательству СНГ: 22:00 – 06:00 -> 24 часа
      return hour >= 22 || hour < 6 ? '24' : '12';
    } catch (e) {
      const hour = new Date().getHours();
      return hour >= 22 || hour < 6 ? '24' : '12';
    }
  };

  const waitFor = async (conditionFn, timeoutMs = 2500, intervalMs = 50) => {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const result = conditionFn();
      if (result) return result;
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
    return null;
  };

  const triggerFroalaButton = (btn) => {
    const opts = {
      bubbles: true,
      cancelable: true,
      view: window,
      button: 0,
      buttons: 1,
      which: 1
    };

    if (typeof PointerEvent === 'function') {
      btn.dispatchEvent(new PointerEvent('pointerdown', { ...opts, pointerType: 'mouse', isPrimary: true }));
    }
    btn.dispatchEvent(new MouseEvent('mousedown', opts));
    if (typeof PointerEvent === 'function') {
      btn.dispatchEvent(new PointerEvent('pointerup', { ...opts, buttons: 0, pointerType: 'mouse', isPrimary: true }));
    }
    btn.dispatchEvent(new MouseEvent('mouseup', { ...opts, buttons: 0 }));
    btn.click();
  };

  const insertBBCodeIntoEditor = async (bbcode) => {
    const findBbCodeBtn = () => document.querySelector('button.fr-command[data-cmd="xfBbCode"]');
    const findTextarea = () =>
      document.querySelector('form.js-quickReply textarea[name="message"]') ||
      document.querySelector('textarea[name="message"]');

    const bbCodeBtn = findBbCodeBtn();
    const wasActive = bbCodeBtn ? bbCodeBtn.classList.contains('fr-active') : true;

    // Если сейчас визуальный режим — переключаем в BB-код через полную цепочку событий мыши
    if (bbCodeBtn && !wasActive) {
      triggerFroalaButton(bbCodeBtn);
    }

    const textarea = await waitFor(
      () => {
        const btn = findBbCodeBtn();
        const ta = findTextarea();
        if (!ta) return null;
        if (btn && !btn.classList.contains('fr-active')) return null;
        return ta;
      },
      2500,
      50
    );

    if (!textarea) {
      const btnNow = findBbCodeBtn();
      console.warn('Акрапович: не удалось переключить режим BB-кода', {
        btnFound: Boolean(btnNow),
        btnActive: Boolean(btnNow?.classList.contains('fr-active')),
        textareaFound: Boolean(findTextarea())
      });

      if (bbCodeBtn && !wasActive && btnNow?.classList.contains('fr-active')) {
        triggerFroalaButton(btnNow);
      }

      try {
        await navigator.clipboard.writeText(bbcode);
        return 'copied';
      } catch (e) {
        return 'failed';
      }
    }

    const currentValue = textarea.value;
    textarea.value = currentValue.trim() ? `${currentValue}\n\n${bbcode}` : bbcode;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));

    // Если начинали с визуального режима — возвращаем обратно, чтобы сразу видеть превью
    if (!wasActive) {
      await new Promise((resolve) => setTimeout(resolve, 60));
      const btnAfter = findBbCodeBtn();
      if (btnAfter && btnAfter.classList.contains('fr-active')) {
        triggerFroalaButton(btnAfter);
      }
    }

    const scrollTarget =
      document.querySelector('form.js-quickReply .fr-box') ||
      document.querySelector('form.js-quickReply') ||
      textarea;
    scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });

    return 'inserted';
  };

  const formatClaimTitle = (rawTitle) => {
    const clean = rawTitle.trim();
    return clean.length > 27 ? `${clean.slice(0, 27)}...` : clean;
  };

  const createClaimCardHTML = (index, rawTitle, href) => {
    const displayTitle = formatClaimTitle(rawTitle);
    return `
      <div class="claim-card">
        <div class="claim-index">${index}</div>
        <div class="claim-title" title="${escapeAttr(rawTitle)}">${escapeAttr(displayTitle)}</div>
        <a class="claim-open-btn" href="${escapeAttr(href)}" title="Перейти к иску">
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

  const extractLawsuitNumber = () => {
    const title = getCleanThreadTitle();
    const match = title.match(/№\s*([0-9A-Za-zА-Яа-я_-]+)/);
    return match ? match[1] : '';
  };

  const host = document.createElement('div');
  host.id = 'akrapovich-helper-host';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  shadow.innerHTML = `
    <link rel="stylesheet" href="${beerCssUrl}">
    <link rel="stylesheet" href="${helperCssUrl}" id="akrapovichHelperCss">

    <div class="akrapovich-wrapper ${isDark ? 'dark' : 'light'}" id="akrapovichWrapper" style="visibility: hidden;">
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
          <button type="button" class="panel-back-btn" id="panelBackBtn" title="Назад" aria-label="Назад" hidden>
            <i class="md-icon">arrow_back</i>
          </button>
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

  const helperCssLink = shadow.getElementById('akrapovichHelperCss');
  const wrapper = shadow.getElementById('akrapovichWrapper');
  const stick = shadow.getElementById('akrapovichStick');
  const backBtn = shadow.getElementById('panelBackBtn');
  const titleEl = shadow.getElementById('panelTitle');
  const panelBody = shadow.getElementById('panelBody');
  const setupScreen = shadow.getElementById('setupScreen');
  const rotator = shadow.getElementById('taskRotator');

  let savedUserName = '';
  let savedUserNickName = '';
  let savedUserSignature = '';
  let savedUserTimeZone = '';
  let activeLawsuitAction = null;
  let activeProceedingAction = null;

  const animatePanelBody = () => {
    panelBody.classList.remove('panel-view-enter');
    void panelBody.offsetWidth;
    panelBody.classList.add('panel-view-enter');
  };

  const renderTakeLawsuitForm = () => {
    const defaultNumber = extractLawsuitNumber();
    const defaultDate = getTodayFormattedDate(savedUserTimeZone);
    let selectedHours = getDefaultResponseHours(savedUserTimeZone);

    panelBody.innerHTML = `
      <form class="akra-form" id="takeLawsuitForm" autocomplete="off">
        <div class="md-field">
          <input
            type="text"
            id="takeLawsuitNumber"
            name="lawsuitNumber"
            placeholder=" "
            value="${escapeAttr(defaultNumber)}"
          >
          <label for="takeLawsuitNumber">Номер иска</label>
        </div>

        <div class="md-field">
          <input
            type="text"
            id="takeLawsuitDate"
            name="lawsuitDate"
            placeholder=" "
            value="${escapeAttr(defaultDate)}"
          >
          <label for="takeLawsuitDate">Дата</label>
        </div>

        <div class="md-segmented-group">
          <span class="md-segmented-label">Срок на ответ</span>
          <div class="md-segmented" id="takeResponseTime" data-selected="${selectedHours}" role="radiogroup" aria-label="Срок на ответ">
            <span class="md-segmented-thumb" aria-hidden="true"></span>
            <button
              type="button"
              class="md-segmented-option ${selectedHours === '12' ? 'is-active' : ''}"
              data-hours="12"
              role="radio"
              aria-checked="${selectedHours === '12'}"
            >
              12 часов
            </button>
            <button
              type="button"
              class="md-segmented-option ${selectedHours === '24' ? 'is-active' : ''}"
              data-hours="24"
              role="radio"
              aria-checked="${selectedHours === '24'}"
            >
              24 часа
            </button>
          </div>
        </div>

        <button type="submit" class="akra-submit-btn" id="takeSubmitBtn">
          <i class="md-icon" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = panelBody.querySelector('#takeLawsuitForm');
    const submitBtn = form.querySelector('#takeSubmitBtn');
    const submitIcon = submitBtn.querySelector('.md-icon');
    const submitText = submitBtn.querySelector('span');
    const segmented = form.querySelector('#takeResponseTime');
    const options = segmented.querySelectorAll('.md-segmented-option');

    options.forEach((optionBtn) => {
      optionBtn.addEventListener('click', () => {
        selectedHours = optionBtn.dataset.hours;
        segmented.dataset.selected = selectedHours;
        options.forEach((btn) => {
          const active = btn === optionBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-checked', String(active));
        });
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const templates = globalThis.AkrapovichTemplates;
      if (!templates?.buildTakeLawsuit) {
        console.error('Акрапович: templates.js не загружен');
        return;
      }

      submitBtn.disabled = true;

      const bbcode = templates.buildTakeLawsuit({
        lawsuitNumber: form.lawsuitNumber.value.trim(),
        date: form.lawsuitDate.value.trim(),
        responseHours: Number(selectedHours),
        userNickName: savedUserNickName,
        userSignature: savedUserSignature
      });

      const status = await insertBBCodeIntoEditor(bbcode);

      if (status === 'inserted') {
        submitIcon.textContent = 'check';
        submitText.textContent = 'Вставлено';
      } else if (status === 'copied') {
        submitIcon.textContent = 'content_copy';
        submitText.textContent = 'Скопировано';
      } else {
        submitIcon.textContent = 'error';
        submitText.textContent = 'Редактор не найден';
      }

      setTimeout(() => {
        submitIcon.textContent = 'content_paste_go';
        submitText.textContent = 'Вставить в ответ';
        submitBtn.disabled = false;
      }, 1500);
    });

    animatePanelBody();
  };

  const renderLawsuitMainMenu = () => {
    activeLawsuitAction = null;
    activeProceedingAction = null;
    backBtn.hidden = true;
    titleEl.textContent = getCleanThreadTitle();

    panelBody.innerHTML = `
      <div class="lawsuit-actions">
        ${lawsuitActions
          .map(
            (action) => `
              <button type="button" class="lawsuit-action-card" data-action="${action.id}">
                <span class="lawsuit-action-icon" aria-hidden="true">
                  <i class="md-icon">${action.icon}</i>
                </span>
                <span class="lawsuit-action-label">${action.label}</span>
                <i class="md-icon lawsuit-action-chevron" aria-hidden="true">chevron_right</i>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    panelBody.querySelectorAll('.lawsuit-action-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = lawsuitActions.find((item) => item.id === btn.dataset.action);
        if (action) renderLawsuitSubScreen(action);
      });
    });

    animatePanelBody();
  };

  const renderProceedingsMenu = () => {
    activeProceedingAction = null;
    backBtn.hidden = false;
    titleEl.textContent = 'Судопроизводство';

    panelBody.innerHTML = `
      <div class="proceedings-grid">
        ${proceedingsActions
          .map(
            (action) => `
              <button type="button" class="proceedings-tile" data-proceeding="${action.id}">
                <span class="proceedings-tile-icon" aria-hidden="true">
                  <i class="md-icon">${action.icon}</i>
                </span>
                <span class="proceedings-tile-label">${action.label}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    panelBody.querySelectorAll('.proceedings-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subAction = proceedingsActions.find((item) => item.id === btn.dataset.proceeding);
        if (subAction) {
          activeProceedingAction = subAction;
          backBtn.hidden = false;
          titleEl.textContent = subAction.label;
          panelBody.innerHTML = '';
          animatePanelBody();
        }
      });
    });

    animatePanelBody();
  };

  const renderLawsuitSubScreen = (action) => {
    activeLawsuitAction = action;
    backBtn.hidden = false;

    if (action.id === 'take') {
      activeProceedingAction = null;
      titleEl.textContent = action.label;
      renderTakeLawsuitForm();
      return;
    }

    if (action.id === 'proceedings') {
      if (activeProceedingAction) {
        titleEl.textContent = activeProceedingAction.label;
        panelBody.innerHTML = '';
        animatePanelBody();
      } else {
        renderProceedingsMenu();
      }
      return;
    }

    activeProceedingAction = null;
    titleEl.textContent = action.label;
    panelBody.innerHTML = '';
    animatePanelBody();
  };

  backBtn.addEventListener('click', () => {
    if (activeProceedingAction) {
      renderProceedingsMenu();
    } else if (activeLawsuitAction) {
      renderLawsuitMainMenu();
    }
  });

  const updatePanelContext = (userName) => {
    const isLawsuitsSection = window.location.pathname.includes('/forums/3395');
    const isJudgeLawsuitThread =
      window.location.pathname.includes('/threads/') &&
      Boolean(document.querySelector('[name^="gazar_judge_"]'));

    if (isJudgeLawsuitThread) {
      if (activeLawsuitAction) {
        renderLawsuitSubScreen(activeLawsuitAction);
      } else {
        renderLawsuitMainMenu();
      }
      return;
    }

    activeLawsuitAction = null;
    activeProceedingAction = null;
    backBtn.hidden = true;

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

  const waitForCss = new Promise((resolve) => {
    if (helperCssLink.sheet) {
      resolve();
      return;
    }
    helperCssLink.addEventListener('load', resolve, { once: true });
    helperCssLink.addEventListener('error', resolve, { once: true });
  });

  const loadStorage = new Promise((resolve) => {
    chrome.storage.local.get(
      [
        'setupCompleted',
        'userName',
        'userNickName',
        'userSignature',
        'userTimeZone',
        'stickBottom',
        'panelOpen'
      ],
      resolve
    );
  });

  Promise.all([waitForCss, loadStorage]).then(([, result]) => {
    savedUserNickName = result.userNickName || '';
    savedUserSignature = result.userSignature || '';
    savedUserTimeZone = result.userTimeZone || '';

    if (result.setupCompleted && result.userName) {
      savedUserName = result.userName;
      panelBody.hidden = false;
      setupScreen.hidden = true;
      updatePanelContext(savedUserName);
    } else {
      titleEl.textContent = 'Акрапович #Форумный';
      backBtn.hidden = true;
      panelBody.hidden = true;
      setupScreen.hidden = false;
    }

    if (typeof result.stickBottom === 'number') {
      applyClampedBottom(result.stickBottom);
    } else {
      applyClampedBottom(16);
    }

    wrapper.classList.toggle('is-open', Boolean(result.panelOpen));

    void wrapper.offsetWidth;
    wrapper.style.visibility = '';

    requestAnimationFrame(() => {
      wrapper.classList.add('is-ready');
    });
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
      wrapper.classList.toggle('is-open', willOpen);
      chrome.storage.local.set({ panelOpen: willOpen });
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