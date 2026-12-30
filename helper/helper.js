(() => {
  if (document.getElementById('akrapovich-helper-host')) return;

  const fontUrl = chrome.runtime.getURL('libs/material-symbols-outlined.woff2');
  const googleSansUrl = chrome.runtime.getURL('libs/google-sans.woff2');
  const beerCssUrl = chrome.runtime.getURL('libs/beer.min.css');
  const baseCssUrl = chrome.runtime.getURL('styles/base.css');
  const componentsCssUrl = chrome.runtime.getURL('styles/components.css');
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
      @font-face {
        font-family: 'Google Sans';
        font-style: normal;
        font-weight: 400 700;
        font-display: swap;
        src: url('${googleSansUrl}') format('woff2');
      }
    `;
    document.head.appendChild(fontStyle);
  }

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

  // Общие утилиты
  const normalizeArizonaThreadUrl = (raw) => {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withProtocol);
      if (!/^(www\.)?forum\.arizona-rp\.com$/i.test(parsed.hostname)) return null;
      if (!/^\/threads\/[^/]+/i.test(parsed.pathname)) return null;
      return parsed.href;
    } catch (e) {
      return null;
    }
  };

  const updateScrollFade = (el) => {
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 1) {
      el.classList.remove('has-scroll-top', 'has-scroll-bottom');
      return;
    }
    el.classList.toggle('has-scroll-top', el.scrollTop > 1);
    el.classList.toggle('has-scroll-bottom', el.scrollTop < maxScroll - 1);
  };

  const bindScrollFade = (el) => {
    if (!el) return;
    el.classList.add('md-scroll-fade');
    if (el.dataset.scrollFadeBound !== '1') {
      el.dataset.scrollFadeBound = '1';
      el.addEventListener('scroll', () => updateScrollFade(el), { passive: true });
    }
    requestAnimationFrame(() => updateScrollFade(el));
  };

  const escapeAttr = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const formatTileLabelHtml = (label) => escapeAttr(label).replace(/\n/g, '<br>');

  const formatRpName = (raw) => {
    const helper = globalThis.AkrapovichTemplates?.formatRpName;
    if (helper) return helper(raw);
    return String(raw || '')
      .replace(/_/g, ' ')
      .replace(/[.,;]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const isValidDate = (value) => {
    const match = String(value || '').trim().match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!match) return false;
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  };

  const isValidTime = (value) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(String(value || '').trim());

  const resolveTimeZone = (timeZone) => {
    if (timeZone) {
      try {
        Intl.DateTimeFormat(undefined, { timeZone });
        return timeZone;
      } catch (e) {
        // Откат на системный пояс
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

  // Работа с редактором Froala / XenForo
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

  const fillThreadTitle = (title) => {
    if (!title) return false;
    const titleInput =
      document.querySelector('form textarea[name="title"]') ||
      document.querySelector('input[name="title"]') ||
      document.querySelector('[name="title"]');
    if (!titleInput) return false;

    titleInput.value = title;
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  };

  const insertFdCase = async ({ title, bbcode }) => {
    fillThreadTitle(title);
    return insertBBCodeIntoEditor(bbcode);
  };

  const handleTemplateSubmit = async (submitBtn, buildBbcodeFn, onInserted) => {
    const submitIcon = submitBtn.querySelector('.md-icon');
    const submitText = submitBtn.querySelector('span');

    const bbcode = buildBbcodeFn();
    if (!bbcode) {
      console.error('Акрапович: templates.js не загружен или шаблон недоступен');
      return;
    }

    submitBtn.disabled = true;

    const status = await insertBBCodeIntoEditor(bbcode);

    if (status === 'inserted') {
      if (typeof onInserted === 'function') {
        onInserted();
      }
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
  };

  // Shadow DOM и оболочка панели
  const host = document.createElement('div');
  host.id = 'akrapovich-helper-host';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  shadow.innerHTML = `
    <link rel="stylesheet" href="${beerCssUrl}">
    <link rel="stylesheet" href="${baseCssUrl}" id="akrapovichBaseCss">
    <link rel="stylesheet" href="${componentsCssUrl}" id="akrapovichComponentsCss">
    <link rel="stylesheet" href="${helperCssUrl}" id="akrapovichHelperCss">

    <div class="akrapovich-wrapper ${isDark ? 'dark' : 'light'}" id="akrapovichWrapper" style="visibility: hidden;">
      <div class="akrapovich-stick" id="akrapovichStick" title="Акрапович #Форумный (клик — открыть, тянуть — двигать)">
        <div class="stick-arrow">
          <i class="md-icon md-icon--md" aria-hidden="true">chevron_left</i>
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
            <i class="md-icon md-icon--sm" aria-hidden="true">arrow_back</i>
          </button>
          <div class="panel-title" id="panelTitle">Акрапович #Форумный</div>
          <button type="button" class="panel-add-btn" id="panelAddBtn" title="Добавить пункт" aria-label="Добавить пункт" hidden>
            <i class="md-icon md-icon--sm" aria-hidden="true">add</i>
          </button>
          <button
            type="button"
            class="panel-update-btn"
            id="panelUpdateBtn"
            title="Доступно обновление"
            aria-label="Доступно обновление"
            hidden
          >
            <i class="md-icon md-icon--sm" aria-hidden="true">notification_important</i>
          </button>
        </div>

        <div class="md-divider panel-divider"></div>

        <div class="panel-body md-scrollbar md-scroll-fade" id="panelBody" hidden></div>

        <div class="setup-screen" id="setupScreen" hidden>
          <div class="setup-capabilities">
            <div class="setup-ready-label">Акрапович уже готов:</div>
            <div class="md-rotator setup-rotator" id="taskRotator">${tasks[0]}</div>
          </div>

          <button type="button" class="md-btn md-btn--filled setup-btn" id="openSetupBtn">
            <span>Настроить</span>
            <i class="md-icon md-icon--xs" aria-hidden="true">arrow_forward</i>
          </button>
        </div>
      </div>
    </div>
  `;

  const baseCssLink = shadow.getElementById('akrapovichBaseCss');
  const componentsCssLink = shadow.getElementById('akrapovichComponentsCss');
  const helperCssLink = shadow.getElementById('akrapovichHelperCss');
  const wrapper = shadow.getElementById('akrapovichWrapper');
  const stick = shadow.getElementById('akrapovichStick');
  const backBtn = shadow.getElementById('panelBackBtn');
  const addBtn = shadow.getElementById('panelAddBtn');
  const titleEl = shadow.getElementById('panelTitle');
  const updateBtn = shadow.getElementById('panelUpdateBtn');
  const panelBody = shadow.getElementById('panelBody');
  const setupScreen = shadow.getElementById('setupScreen');
  const rotator = shadow.getElementById('taskRotator');

  bindScrollFade(panelBody);

  ['keydown', 'keyup', 'keypress'].forEach((eventType) => {
    wrapper.addEventListener(eventType, (event) => {
      event.stopPropagation();
    });
  });

  const renderUpdateIndicator = (state) => {
    const hasUpdate = state?.status === 'update_available' && Boolean(state.latestVersion);
    updateBtn.hidden = !hasUpdate;
    if (hasUpdate) {
      const label = `Доступно обновление v${state.latestVersion}`;
      updateBtn.title = label;
      updateBtn.setAttribute('aria-label', label);
    }
  };

  const maybeAutoCheckUpdates = () => {
    chrome.runtime.sendMessage({ action: 'checkUpdates' }, (response) => {
      if (chrome.runtime.lastError) return;
      if (response?.state) {
        renderUpdateIndicator(response.state);
      }
    });
  };

  updateBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'openSettingsAbout' });
  });

  const animatePanelBody = () => {
    panelBody.classList.remove('panel-view-enter');
    void panelBody.offsetWidth;
    panelBody.classList.add('panel-view-enter');
    requestAnimationFrame(() => updateScrollFade(panelBody));
  };

  // Профиль и связь с модулями
  let devModeEnabled = false;
  let devAllowLawsuitWork = false;
  let savedUserOrganization = 'judge';
  let savedUserName = '';
  let savedUserNickName = '';
  let savedUserPosition = '';
  let savedUserSignature = '';
  let savedUserContactType = 'discord';
  let savedUserContactValue = '';
  let savedUserTimeZone = '';

  const modulesRegistry = globalThis.AkrapovichModules || {};

  const getActiveModule = () => modulesRegistry[savedUserOrganization] || modulesRegistry.judge || null;

  const createModuleContext = () => ({
    panelBody,
    titleEl,
    backBtn,
    addBtn,
    animatePanelBody,
    bindScrollFade,
    updateScrollFade,
    user: {
      organization: savedUserOrganization,
      name: savedUserName,
      nickName: savedUserNickName,
      position: savedUserPosition,
      signature: savedUserSignature,
      contactType: savedUserContactType,
      contactValue: savedUserContactValue,
      timeZone: savedUserTimeZone
    },
    dev: {
      enabled: devModeEnabled,
      allowLawsuitWork: devAllowLawsuitWork
    },
    utils: {
      escapeAttr,
      formatTileLabelHtml,
      formatRpName,
      isValidDate,
      isValidTime,
      getTodayFormattedDate,
      getDefaultResponseHours,
      normalizeArizonaThreadUrl,
      waitFor
    },
    editor: {
      insertBBCodeIntoEditor,
      fillThreadTitle,
      insertFdCase,
      handleTemplateSubmit
    }
  });

  const updatePanelContext = () => {
    const activeModule = getActiveModule();
    if (!activeModule?.render) {
      addBtn.hidden = true;
      backBtn.hidden = true;
      titleEl.textContent = `Привет, ${savedUserName}!`;
      panelBody.innerHTML = '';
      return;
    }
    activeModule.render(createModuleContext());
  };

  backBtn.addEventListener('click', () => {
    getActiveModule()?.handleBack?.(createModuleContext());
  });

  addBtn.addEventListener('click', () => {
    getActiveModule()?.handleAdd?.(createModuleContext());
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;

    if (changes.updateCheckCache) {
      renderUpdateIndicator(changes.updateCheckCache.newValue);
    }

    if (
      changes.userOrganization ||
      changes.userPosition ||
      changes.userContactType ||
      changes.userContactValue ||
      changes.devModeEnabled ||
      changes.devAllowLawsuitWork
    ) {
      if (changes.userOrganization) {
        savedUserOrganization = changes.userOrganization.newValue === 'fbi' ? 'fbi' : 'judge';
        Object.values(modulesRegistry).forEach((mod) => mod?.reset?.());
      }
      if (changes.userPosition) {
        savedUserPosition = changes.userPosition.newValue || '';
      }
      if (changes.userContactType) {
        savedUserContactType = changes.userContactType.newValue === 'vk' ? 'vk' : 'discord';
      }
      if (changes.userContactValue) {
        savedUserContactValue = changes.userContactValue.newValue || '';
      }
      if (changes.devModeEnabled) {
        devModeEnabled = Boolean(changes.devModeEnabled.newValue);
      }
      if (changes.devAllowLawsuitWork) {
        devAllowLawsuitWork = Boolean(changes.devAllowLawsuitWork.newValue);
      }
      if (!panelBody.hidden) {
        updatePanelContext();
      }
    }
  });

  // Позиционирование стика и инициализация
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

  const waitForLink = (linkEl) =>
    new Promise((resolve) => {
      if (linkEl.sheet) {
        resolve();
        return;
      }
      linkEl.addEventListener('load', resolve, { once: true });
      linkEl.addEventListener('error', resolve, { once: true });
    });

  const waitForAllCss = Promise.all([
    waitForLink(baseCssLink),
    waitForLink(componentsCssLink),
    waitForLink(helperCssLink)
  ]);

  const moduleStorageKeys = Object.values(modulesRegistry).flatMap((mod) =>
    Array.isArray(mod?.storageKeys) ? mod.storageKeys : []
  );

  const loadStorage = new Promise((resolve) => {
    chrome.storage.local.get(
      [
        'setupCompleted',
        'userOrganization',
        'userName',
        'userNickName',
        'userPosition',
        'userSignature',
        'userContactType',
        'userContactValue',
        'userTimeZone',
        'stickBottom',
        'panelOpen',
        'updateCheckCache',
        'devModeEnabled',
        'devAllowLawsuitWork',
        ...moduleStorageKeys
      ],
      resolve
    );
  });

  Promise.all([waitForAllCss, loadStorage]).then(([, result]) => {
    devModeEnabled = Boolean(result.devModeEnabled);
    devAllowLawsuitWork = Boolean(result.devAllowLawsuitWork);
    savedUserOrganization = result.userOrganization === 'fbi' ? 'fbi' : 'judge';
    savedUserNickName = result.userNickName || '';
    savedUserPosition = result.userPosition || '';
    savedUserSignature = result.userSignature || '';
    savedUserContactType = result.userContactType === 'vk' ? 'vk' : 'discord';
    savedUserContactValue = result.userContactValue || '';
    savedUserTimeZone = result.userTimeZone || '';

    renderUpdateIndicator(result.updateCheckCache);

    if (result.setupCompleted && result.userName) {
      savedUserName = result.userName;
      panelBody.hidden = false;
      setupScreen.hidden = true;
      updatePanelContext();
    } else {
      titleEl.textContent = 'Акрапович #Форумный';
      backBtn.hidden = true;
      addBtn.hidden = true;
      panelBody.hidden = true;
      setupScreen.hidden = false;
    }

    if (typeof result.stickBottom === 'number') {
      applyClampedBottom(result.stickBottom);
    } else {
      applyClampedBottom(16);
    }

    const isOpen = Boolean(result.panelOpen);
    wrapper.classList.toggle('is-open', isOpen);
    if (isOpen) {
      maybeAutoCheckUpdates();
    }

    void wrapper.offsetWidth;
    wrapper.style.visibility = '';

    requestAnimationFrame(() => {
      wrapper.classList.add('is-ready');
    });

    const ctx = createModuleContext();
    Object.values(modulesRegistry).forEach((mod) => mod?.onReady?.(ctx, result));
  });

  let currentIndex = 0;
  setInterval(() => {
    if (setupScreen.hidden) return;

    rotator.classList.add('fade-out');
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % tasks.length;
      rotator.textContent = tasks[currentIndex];
      rotator.classList.remove('fade-out');
    }, 300);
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
      if (willOpen) {
        if (!panelBody.hidden) {
          updatePanelContext();
        }
        maybeAutoCheckUpdates();
      }
    }
  };

  stick.addEventListener('pointerup', endDrag);
  stick.addEventListener('pointercancel', endDrag);

  shadow.getElementById('openSetupBtn').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'openSetup' });
  });
})();