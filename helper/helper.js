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

  const lawsuitActions = [
    { id: 'take', label: 'Взять в работу', icon: 'cases' },
    { id: 'proceedings', label: 'Судопроизводство', icon: 'account_balance' },
    { id: 'close', label: 'Вынести постановление', icon: 'gavel' }
  ];

  const proceedingsActions = [
    { id: 'request_explanation', label: 'Запросить пояснения', icon: 'photo_camera' },
    { id: 'schedule_hearing', label: 'Назначить судебное заседание', icon: 'groups' }
  ];

  const verdictActions = [
    { id: 'descriptive', label: 'Описательная часть', icon: 'description' },
    { id: 'operative', label: 'Резолютивная часть', icon: 'fact_check' }
  ];

  const organizationSpheres = [
    {
      id: 'ca',
      label: 'ЦА',
      fullTitle: 'Центральный Аппарат',
      icon: 'account_balance',
      layout: 'featured',
      items: [
        { tileLabel: 'Правительство', displayLabel: 'Правительство', value: 'Government', featured: true },
        { tileLabel: 'ГЦЛ', displayLabel: 'Центр Лицензирования', value: 'Licensing Center' },
        { tileLabel: 'СтК', displayLabel: 'Страховая Компания', value: 'Insurance Company' }
      ]
    },
    {
      id: 'mj',
      label: 'МЮ',
      fullTitle: 'Министерство Юстиции',
      icon: 'local_police',
      layout: 'featured',
      items: [
        {
          tileLabel: 'Федеральное Бюро Расследований',
          displayLabel: 'Федеральное Бюро Расследований',
          value: 'Federal Bureau of Investigation',
          featured: true
        },
        { tileLabel: 'ЛСПД', displayLabel: 'Полиция г. ЛС', value: 'Los Santos Police Department' },
        { tileLabel: 'РКШД', displayLabel: 'Полиция о. РК', value: 'Red County Sheriff Department' },
        { tileLabel: 'СФПД', displayLabel: 'Полиция г. СФ', value: 'San Fierro Police Department' },
        { tileLabel: 'ЛВПД', displayLabel: 'Полиция г. ЛВ', value: 'Las Venturas Police Department' }
      ]
    },
    {
      id: 'mo',
      label: 'МО',
      fullTitle: 'Министерство Обороны',
      icon: 'shield',
      layout: 'columns',
      items: [
        { tileLabel: 'Армия\nЛС', displayLabel: 'Армия г. ЛС', value: 'Los Santos Army' },
        { tileLabel: 'Армия\nСФ', displayLabel: 'Армия г. СФ', value: 'San Fierro Army' },
        { tileLabel: 'ТСР', displayLabel: 'Тюрьма Строгого Режима', value: 'Maximum Security Prison' }
      ]
    },
    {
      id: 'mh',
      label: 'МЗ',
      fullTitle: 'Министерство Здравоохранения',
      icon: 'medical_services',
      layout: 'featured',
      items: [
        {
          tileLabel: 'Пожарный Департамент',
          displayLabel: 'Пожарный Департамент',
          value: 'Fire Department',
          featured: true
        },
        { tileLabel: 'ЛСМЦ', displayLabel: 'Больница г. ЛС', value: 'Los Santos Medical Center' },
        { tileLabel: 'ДЖМЦ', displayLabel: 'Больница Джефферсон', value: 'Jefferson Medical Center' },
        { tileLabel: 'СФМЦ', displayLabel: 'Больница г. СФ', value: 'San Fierro Medical Center' },
        { tileLabel: 'ЛВМЦ', displayLabel: 'Больница г. ЛВ', value: 'Las Venturas Medical Center' }
      ]
    },
    {
      id: 'media',
      label: 'СМИ',
      fullTitle: 'Средства Массовой Информации',
      icon: 'newspaper',
      layout: 'columns',
      items: [
        { tileLabel: 'СМИ\nЛС', displayLabel: 'Радиоцентр г. ЛС', value: 'Radiocentre Los Santos' },
        { tileLabel: 'СМИ\nСФ', displayLabel: 'Радиоцентр г. СФ', value: 'Radiocentre San Fierro' },
        { tileLabel: 'СМИ\nЛВ', displayLabel: 'Радиоцентр г. ЛВ', value: 'Radiocentre Las Venturas' }
      ]
    },
    {
      id: 'ministers',
      label: 'Министры',
      fullTitle: 'Министры',
      icon: 'workspace_premium',
      accent: true,
      layout: 'featured',
      items: [
        { tileLabel: 'Премьер-Министр', displayLabel: 'Премьер-Министр', value: 'Prime Minister', featured: true },
        { tileLabel: 'МЮ', displayLabel: 'Министр Юстиции', value: 'Minister of Justice' },
        { tileLabel: 'МО', displayLabel: 'Министр Обороны', value: 'Minister of Defense' },
        { tileLabel: 'МЗ', displayLabel: 'Министр Здравоохранения', value: 'Minister of Health' },
        { tileLabel: 'СМИ', displayLabel: 'Министр СМИ', value: 'Minister of Mass Media' }
      ]
    }
  ];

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

  const setJudgeThreadControls = ({ prefixLabel, pinned } = {}) => {
    const scope = document.querySelector('form.js-quickReply') || document;

    if (prefixLabel) {
      const prefixSelect = scope.querySelector('select[name="gazar_judge_prefix"]');
      if (prefixSelect) {
        const normalizedTarget = prefixLabel.trim().toLowerCase();
        const targetIndex = Array.from(prefixSelect.options).findIndex(
          (option) => option.textContent.trim().toLowerCase() === normalizedTarget
        );

        if (targetIndex !== -1) {
          const targetOption = prefixSelect.options[targetIndex];
          const changed = prefixSelect.selectedIndex !== targetIndex;
          prefixSelect.selectedIndex = targetIndex;
          targetOption.selected = true;
          prefixSelect.value = targetOption.value;
          if (changed) {
            prefixSelect.dispatchEvent(new Event('input', { bubbles: true }));
            prefixSelect.dispatchEvent(new Event('change', { bubbles: true }));
          }
        } else {
          console.warn('Акрапович: в списке префиксов не найден вариант', prefixLabel);
        }
      }
    }

    if (typeof pinned === 'boolean') {
      const pinnedCheckbox = scope.querySelector('input[type="checkbox"][name="gazar_judge_pinned"]');
      if (pinnedCheckbox && pinnedCheckbox.checked !== pinned) {
        pinnedCheckbox.checked = pinned;
        pinnedCheckbox.dispatchEvent(new Event('input', { bubbles: true }));
        pinnedCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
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
          <i class="md-icon md-icon--sm" aria-hidden="true">visibility</i>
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

  const extractLawsuitParticipants = () => {
    const firstPostBody = document.querySelector('.message--post .bbWrapper');
    if (!firstPostBody) {
      return { plaintiff: '', defendant: '', filingDate: '' };
    }

    const text = firstPostBody.innerText || firstPostBody.textContent || '';

    const headerMatch = text.match(
      /Я,\s*граждан(?:ин|ка)\s+штата\s+Туксон,?\s+(.+?),\s*подаю\s+исковое\s+заявление\s+на\s+граждан(?:ина|ку)\s+штата\s+Туксон\s*[-–—]\s*([^.\n\r]+)/i
    );
    const accusedMatch = text.match(/Имя\s+Фамилия\s+обвиняемого\s*:\s*([^\n\r]+)/i);
    const dateMatch = text.match(/Дата\s*:\s*(\d{1,2}\.\d{1,2}\.\d{2,4})/i);

    const plaintiff = headerMatch ? formatRpName(headerMatch[1]) : '';
    const headerDefendant = headerMatch ? formatRpName(headerMatch[2]) : '';
    const accusedDefendant = accusedMatch ? formatRpName(accusedMatch[1]) : '';
    const filingDate = dateMatch ? dateMatch[1] : '';

    let defendant = '';
    if (headerDefendant && accusedDefendant) {
      defendant =
        headerDefendant.toLowerCase() === accusedDefendant.toLowerCase() ? headerDefendant : '';
    } else {
      defendant = headerDefendant || accusedDefendant;
    }

    return { plaintiff, defendant, filingDate };
  };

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

        <div class="panel-body md-scrollbar" id="panelBody" hidden></div>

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

  let devModeEnabled = false;
  let devAllowLawsuitWork = false;
  let savedUserName = '';
  let savedUserNickName = '';
  let savedUserSignature = '';
  let savedUserTimeZone = '';
  let activeLawsuitAction = null;
  let activeProceedingAction = null;
  let activeVerdictAction = null;
  let isSelectingOrganization = false;
  let selectedOrgSphere = null;
  let lawsuitParticipants = { plaintiff: '', defendant: '', filingDate: '' };
  let draftDefendantName = '';
  let selectedOrganization = null;
  let draftDescriptiveType = 'civil';
  let draftEstablishedText = '';
  let draftRulingItems = ['', '', ''];
  let activeRulingPickerIndex = null;

  const isDevLawsuitThread = () => {
    const html = document.documentElement;
    return (
      devModeEnabled &&
      devAllowLawsuitWork &&
      html.dataset.template === 'thread_view' &&
      html.dataset.containerKey === 'node-3395'
    );
  };

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;

    if (changes.updateCheckCache) {
      renderUpdateIndicator(changes.updateCheckCache.newValue);
    }

    if (changes.devModeEnabled || changes.devAllowLawsuitWork) {
      if (changes.devModeEnabled) {
        devModeEnabled = Boolean(changes.devModeEnabled.newValue);
      }
      if (changes.devAllowLawsuitWork) {
        devAllowLawsuitWork = Boolean(changes.devAllowLawsuitWork.newValue);
      }
      if (!panelBody.hidden) {
        updatePanelContext(savedUserName);
      }
    }
  });

  const animatePanelBody = () => {
    panelBody.classList.remove('panel-view-enter');
    void panelBody.offsetWidth;
    panelBody.classList.add('panel-view-enter');
  };

  const buildDescriptiveTemplate = (type) => {
    const templates = globalThis.AkrapovichTemplates;
    if (!templates) return '';

    const payload = {
      filingDate: lawsuitParticipants.filingDate,
      plaintiffName: lawsuitParticipants.plaintiff,
      defendantName: lawsuitParticipants.defendant,
      timeZone: savedUserTimeZone
    };

    if (type === 'federal' && templates.buildDescriptiveFederal) {
      return templates.buildDescriptiveFederal(payload);
    }
    if (templates.buildDescriptiveCivil) {
      return templates.buildDescriptiveCivil(payload);
    }
    return '';
  };

  const applyRulingPlaceholders = (text) => {
    const lawsuitNumber = extractLawsuitNumber();
    if (!lawsuitNumber) return text;
    return text.replace(/№N\b/g, `№${lawsuitNumber}`);
  };

  const submitVerdict = (submitBtn) => {
    handleTemplateSubmit(submitBtn, () => {
      const templates = globalThis.AkrapovichTemplates;
      if (!templates?.buildVerdict) return null;

      return templates.buildVerdict({
        lawsuitNumber: extractLawsuitNumber(),
        filingDate: lawsuitParticipants.filingDate,
        plaintiffName: lawsuitParticipants.plaintiff,
        establishedText: draftEstablishedText,
        rulingItems: draftRulingItems,
        userNickName: savedUserNickName
      });
    });
  };

  addBtn.addEventListener('click', () => {
    if (activeVerdictAction?.id !== 'operative' || activeRulingPickerIndex !== null) return;
    draftRulingItems.push('');
    renderOperativeScreen(true);
  });

  const renderTakeLawsuitForm = () => {
    addBtn.hidden = true;
    const defaultNumber = extractLawsuitNumber();
    const defaultDate = getTodayFormattedDate(savedUserTimeZone);
    let selectedHours = getDefaultResponseHours(savedUserTimeZone);

    panelBody.innerHTML = `
      <form class="akra-form" id="takeLawsuitForm" autocomplete="off">
        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="takeLawsuitNumber"
            name="lawsuitNumber"
            placeholder=" "
            value="${escapeAttr(defaultNumber)}"
          >
          <label class="md-field-label" for="takeLawsuitNumber">Номер иска</label>
        </div>

        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="takeLawsuitDate"
            name="lawsuitDate"
            placeholder=" "
            value="${escapeAttr(defaultDate)}"
          >
          <label class="md-field-label" for="takeLawsuitDate">Дата</label>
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

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="takeSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = panelBody.querySelector('#takeLawsuitForm');
    const submitBtn = form.querySelector('#takeSubmitBtn');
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

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      handleTemplateSubmit(
        submitBtn,
        () => {
          const templates = globalThis.AkrapovichTemplates;
          if (!templates?.buildTakeLawsuit) return null;

          return templates.buildTakeLawsuit({
            lawsuitNumber: form.lawsuitNumber.value.trim(),
            date: form.lawsuitDate.value.trim(),
            responseHours: Number(selectedHours),
            userNickName: savedUserNickName,
            userSignature: savedUserSignature
          });
        },
        () => {
          setJudgeThreadControls({
            prefixLabel: 'На рассмотрении',
            pinned: true
          });
        }
      );
    });

    animatePanelBody();
  };

  const renderOrgSphereScreen = (sphere) => {
    addBtn.hidden = true;
    selectedOrgSphere = sphere;
    isSelectingOrganization = true;
    backBtn.hidden = false;
    titleEl.textContent = sphere.fullTitle;

    const gridClass = sphere.layout === 'columns' ? 'org-items-columns' : 'org-items-featured';
    const isFourBelow = sphere.layout === 'featured' && sphere.items.length > 3;

    panelBody.innerHTML = `
      <div class="org-items-grid ${gridClass} ${isFourBelow ? 'is-compact' : ''}">
        ${sphere.items
          .map(
            (org, idx) => `
              <button
                type="button"
                class="proceedings-tile org-item-btn ${org.featured ? 'is-featured' : ''} ${sphere.accent && org.featured ? 'is-accent' : ''} ${selectedOrganization?.value === org.value ? 'is-selected' : ''}"
                data-org-index="${idx}"
              >
                <span class="org-item-label">${formatTileLabelHtml(org.tileLabel)}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    panelBody.querySelectorAll('.org-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const org = sphere.items[Number(btn.dataset.orgIndex)];
        if (!org) return;

        selectedOrganization = {
          value: org.value,
          displayLabel: org.displayLabel,
          icon: sphere.icon
        };
        renderRequestExplanationForm();
      });
    });

    animatePanelBody();
  };

  const renderOrganizationPicker = () => {
    addBtn.hidden = true;
    selectedOrgSphere = null;
    isSelectingOrganization = true;
    backBtn.hidden = false;
    titleEl.textContent = 'Выбор организации';

    panelBody.innerHTML = `
      <div class="org-grid">
        ${organizationSpheres
          .map(
            (sphere) => `
              <button
                type="button"
                class="proceedings-tile org-tile ${sphere.accent ? 'is-accent' : ''}"
                data-sphere="${sphere.id}"
              >
                <span class="proceedings-tile-icon" aria-hidden="true">
                  <i class="md-icon">${sphere.icon}</i>
                </span>
                <span class="proceedings-tile-label">${sphere.label}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    panelBody.querySelectorAll('.org-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sphere = organizationSpheres.find((item) => item.id === btn.dataset.sphere);
        if (sphere) renderOrgSphereScreen(sphere);
      });
    });

    animatePanelBody();
  };

  const renderRequestExplanationForm = () => {
    addBtn.hidden = true;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    backBtn.hidden = false;
    titleEl.textContent = 'Запросить пояснения';

    const orgLabel = selectedOrganization ? selectedOrganization.displayLabel : 'Выбор организации';
    const orgIcon = selectedOrganization ? selectedOrganization.icon : 'business';

    panelBody.innerHTML = `
      <form class="akra-form" id="requestExplanationForm" autocomplete="off">
        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="reqDefendantName"
            name="defendantName"
            placeholder=" "
            value="${escapeAttr(draftDefendantName)}"
          >
          <label class="md-field-label" for="reqDefendantName">Имя ответчика</label>
        </div>

        <button type="button" class="lawsuit-action-card ${selectedOrganization ? 'has-org' : ''}" id="openOrgPickerBtn">
          <span class="lawsuit-action-icon" aria-hidden="true">
            <i class="md-icon">${orgIcon}</i>
          </span>
          <span class="lawsuit-action-label" title="${escapeAttr(orgLabel)}">${escapeAttr(orgLabel)}</span>
          <i class="md-icon md-icon--md lawsuit-action-chevron" aria-hidden="true">chevron_right</i>
        </button>

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="reqSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = panelBody.querySelector('#requestExplanationForm');
    const defendantInput = form.querySelector('#reqDefendantName');
    const openOrgPickerBtn = form.querySelector('#openOrgPickerBtn');
    const submitBtn = form.querySelector('#reqSubmitBtn');

    defendantInput.addEventListener('input', () => {
      draftDefendantName = defendantInput.value;
    });

    openOrgPickerBtn.addEventListener('click', () => {
      draftDefendantName = defendantInput.value;
      renderOrganizationPicker();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      draftDefendantName = defendantInput.value;

      handleTemplateSubmit(submitBtn, () => {
        const templates = globalThis.AkrapovichTemplates;
        if (!templates?.buildRequestExplanation) return null;

        return templates.buildRequestExplanation({
          lawsuitNumber: extractLawsuitNumber(),
          organization: selectedOrganization?.value || '',
          defendantName: form.defendantName.value.trim(),
          userNickName: savedUserNickName
        });
      });
    });

    animatePanelBody();
  };

  const renderScheduleHearingForm = () => {
    addBtn.hidden = true;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    backBtn.hidden = false;
    titleEl.textContent = 'Назначить судебное заседание';

    panelBody.innerHTML = `
      <form class="akra-form" id="scheduleHearingForm" autocomplete="off">
        <div class="md-field-row">
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="hearingDate"
              name="hearingDate"
              inputmode="numeric"
              maxlength="10"
              placeholder=" "
            >
            <label class="md-field-label" for="hearingDate">Дата</label>
          </div>
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="hearingTime"
              name="hearingTime"
              inputmode="numeric"
              maxlength="5"
              placeholder=" "
            >
            <label class="md-field-label" for="hearingTime">Время</label>
          </div>
        </div>

        <div class="md-field-row akra-form-section-gap">
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="hearingPlaintiff"
              name="plaintiffName"
              placeholder=" "
              value="${escapeAttr(lawsuitParticipants.plaintiff)}"
            >
            <label class="md-field-label" for="hearingPlaintiff">Истец</label>
          </div>
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="hearingDefendant"
              name="defendantName"
              placeholder=" "
              value="${escapeAttr(lawsuitParticipants.defendant)}"
            >
            <label class="md-field-label" for="hearingDefendant">Ответчик</label>
          </div>
        </div>

        <div class="md-field-row">
          <div class="md-field md-field--floating">
            <input type="text" class="md-input" id="hearingProsLawyer" name="prosecutionLawyer" placeholder=" ">
            <label class="md-field-label" for="hearingProsLawyer">Адвокат обвинения</label>
          </div>
          <div class="md-field md-field--floating">
            <input type="text" class="md-input" id="hearingDefLawyer" name="defenseLawyer" placeholder=" ">
            <label class="md-field-label" for="hearingDefLawyer">Адвокат защиты</label>
          </div>
        </div>

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="hearingSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = panelBody.querySelector('#scheduleHearingForm');
    const submitBtn = form.querySelector('#hearingSubmitBtn');
    const dateField = form.hearingDate.closest('.md-field');
    const timeField = form.hearingTime.closest('.md-field');

    form.hearingDate.addEventListener('input', () => {
      dateField.classList.remove('is-invalid');
    });

    form.hearingTime.addEventListener('input', () => {
      timeField.classList.remove('is-invalid');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const dateVal = form.hearingDate.value.trim();
      const timeVal = form.hearingTime.value.trim();
      const dateOk = isValidDate(dateVal);
      const timeOk = isValidTime(timeVal);

      dateField.classList.toggle('is-invalid', !dateOk);
      timeField.classList.toggle('is-invalid', !timeOk);

      if (!dateOk) {
        form.hearingDate.focus();
        return;
      }
      if (!timeOk) {
        form.hearingTime.focus();
        return;
      }

      handleTemplateSubmit(submitBtn, () => {
        const templates = globalThis.AkrapovichTemplates;
        if (!templates?.buildScheduleHearing) return null;

        return templates.buildScheduleHearing({
          lawsuitNumber: extractLawsuitNumber(),
          filingDate: lawsuitParticipants.filingDate,
          hearingDate: dateVal,
          hearingTime: timeVal,
          plaintiffName: form.plaintiffName.value.trim(),
          defendantName: form.defendantName.value.trim(),
          prosecutionLawyer: form.prosecutionLawyer.value.trim(),
          defenseLawyer: form.defenseLawyer.value.trim(),
          todayDate: getTodayFormattedDate(savedUserTimeZone),
          userNickName: savedUserNickName,
          userSignature: savedUserSignature
        });
      });
    });

    animatePanelBody();
  };

  const renderDescriptiveScreen = () => {
    addBtn.hidden = true;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    backBtn.hidden = false;
    titleEl.textContent = 'Описательная часть';

    if (!draftEstablishedText.trim()) {
      draftEstablishedText = buildDescriptiveTemplate(draftDescriptiveType);
    }

    panelBody.innerHTML = `
      <div class="akra-form" id="descriptiveForm">
        <div class="md-segmented" id="descriptiveTypeSwitch" data-selected="${draftDescriptiveType}" role="radiogroup" aria-label="Тип дела">
          <span class="md-segmented-thumb" aria-hidden="true"></span>
          <button
            type="button"
            class="md-segmented-option ${draftDescriptiveType === 'civil' ? 'is-active' : ''}"
            data-type="civil"
            role="radio"
            aria-checked="${draftDescriptiveType === 'civil'}"
          >
            Гражданское дело
          </button>
          <button
            type="button"
            class="md-segmented-option ${draftDescriptiveType === 'federal' ? 'is-active' : ''}"
            data-type="federal"
            role="radio"
            aria-checked="${draftDescriptiveType === 'federal'}"
          >
            Федеральное дело
          </button>
        </div>

        <textarea
          class="md-textarea akra-textarea md-scrollbar"
          id="descriptiveTextarea"
          name="establishedText"
          placeholder="Текст описательной части..."
          spellcheck="true"
        >${escapeAttr(draftEstablishedText)}</textarea>
      </div>
    `;

    const form = panelBody.querySelector('#descriptiveForm');
    const segmented = form.querySelector('#descriptiveTypeSwitch');
    const options = segmented.querySelectorAll('.md-segmented-option');
    const textarea = form.querySelector('#descriptiveTextarea');

    textarea.addEventListener('input', () => {
      draftEstablishedText = textarea.value;
    });

    options.forEach((optionBtn) => {
      optionBtn.addEventListener('click', () => {
        const nextType = optionBtn.dataset.type;
        if (nextType === draftDescriptiveType) return;

        draftDescriptiveType = nextType;
        segmented.dataset.selected = nextType;
        options.forEach((btn) => {
          const active = btn === optionBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-checked', String(active));
        });

        draftEstablishedText = buildDescriptiveTemplate(nextType);
        textarea.value = draftEstablishedText;
      });
    });

    animatePanelBody();
  };

  const renderOperativePicker = (rowIndex) => {
    const categories = globalThis.AkrapovichTemplates?.RULING_CATEGORIES || [];
    const currentValue = (draftRulingItems[rowIndex] || '').trim();
    activeRulingPickerIndex = rowIndex;
    addBtn.hidden = true;
    backBtn.hidden = false;
    titleEl.textContent = `Пункт №${rowIndex + 1}`;

    panelBody.innerHTML = `
      <div class="operative-picker md-scrollbar" id="operativePicker">
        ${categories
          .map(
            (cat) => `
              <div class="operative-cat-group" data-cat-id="${escapeAttr(cat.id)}">
                <button type="button" class="operative-cat-btn" aria-expanded="false">
                  <span>${escapeAttr(cat.title)}</span>
                  <i class="md-icon md-icon--sm operative-cat-chevron" aria-hidden="true">expand_more</i>
                </button>
                <div class="operative-cat-items">
                  ${cat.items
                    .map((itemText, itemIdx) => {
                      const resolved = applyRulingPlaceholders(itemText);
                      const isSelected = currentValue && currentValue === resolved;
                      return `
                        <button
                          type="button"
                          class="operative-item-btn ${isSelected ? 'is-selected' : ''}"
                          data-cat-id="${escapeAttr(cat.id)}"
                          data-item-index="${itemIdx}"
                        >
                          ${escapeAttr(resolved)}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    `;

    const picker = panelBody.querySelector('#operativePicker');
    const groups = picker.querySelectorAll('.operative-cat-group');

    groups.forEach((group) => {
      const catBtn = group.querySelector('.operative-cat-btn');
      catBtn.addEventListener('click', () => {
        const willOpen = !group.classList.contains('is-open');
        groups.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.operative-cat-btn').setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          group.classList.add('is-open');
          catBtn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    picker.querySelectorAll('.operative-item-btn').forEach((itemBtn) => {
      itemBtn.addEventListener('click', () => {
        const cat = categories.find((c) => c.id === itemBtn.dataset.catId);
        const rawText = cat?.items[Number(itemBtn.dataset.itemIndex)];
        if (!rawText) return;

        draftRulingItems[rowIndex] = applyRulingPlaceholders(rawText);
        activeRulingPickerIndex = null;
        renderOperativeScreen();
      });
    });

    animatePanelBody();
  };

  const renderOperativeScreen = (scrollToBottom = false) => {
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    backBtn.hidden = false;
    addBtn.hidden = false;
    titleEl.textContent = 'Резолютивная часть';

    panelBody.innerHTML = `
      <div class="akra-form">
        <div class="operative-list md-scrollbar" id="operativeList">
          ${draftRulingItems
            .map((value, idx) => {
              const hasValue = Boolean(String(value || '').trim());
              const display = hasValue ? value : 'Выберите пункт...';
              return `
                <div class="operative-row">
                  <div class="claim-index">${idx + 1}</div>
                  <button
                    type="button"
                    class="operative-select-btn ${hasValue ? '' : 'is-placeholder'}"
                    data-row-index="${idx}"
                    title="${escapeAttr(display)}"
                  >
                    <span class="operative-select-text">${escapeAttr(display)}</span>
                    <i class="md-icon md-icon--xs" aria-hidden="true">expand_more</i>
                  </button>
                  <button
                    type="button"
                    class="operative-remove-btn"
                    data-remove-index="${idx}"
                    title="${draftRulingItems.length > 1 ? 'Удалить пункт' : 'Очистить пункт'}"
                    aria-label="${draftRulingItems.length > 1 ? 'Удалить пункт' : 'Очистить пункт'}"
                  >
                    <i class="md-icon md-icon--xs" aria-hidden="true">close</i>
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    const list = panelBody.querySelector('#operativeList');

    list.querySelectorAll('.operative-select-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderOperativePicker(Number(btn.dataset.rowIndex));
      });
    });

    list.querySelectorAll('.operative-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeIndex);
        if (draftRulingItems.length > 1) {
          draftRulingItems.splice(idx, 1);
        } else {
          draftRulingItems[0] = '';
        }
        renderOperativeScreen();
      });
    });

    if (scrollToBottom) {
      list.scrollTop = list.scrollHeight;
    } else {
      animatePanelBody();
    }
  };

  const renderVerdictMenu = () => {
    addBtn.hidden = true;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    backBtn.hidden = false;
    titleEl.textContent = 'Вынести постановление';

    panelBody.innerHTML = `
      <div class="akra-form">
        <div class="proceedings-grid">
          ${verdictActions
            .map(
              (action) => `
                <button type="button" class="proceedings-tile" data-verdict="${action.id}">
                  <span class="proceedings-tile-icon" aria-hidden="true">
                    <i class="md-icon">${action.icon}</i>
                  </span>
                  <span class="proceedings-tile-label">${action.label}</span>
                </button>
              `
            )
            .join('')}
        </div>

        <button type="button" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="verdictSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </div>
    `;

    panelBody.querySelectorAll('.proceedings-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subAction = verdictActions.find((item) => item.id === btn.dataset.verdict);
        if (!subAction) return;

        activeVerdictAction = subAction;
        lawsuitParticipants = extractLawsuitParticipants();

        if (subAction.id === 'descriptive') {
          renderDescriptiveScreen();
          return;
        }

        if (subAction.id === 'operative') {
          renderOperativeScreen();
          return;
        }

        backBtn.hidden = false;
        titleEl.textContent = subAction.label;
        panelBody.innerHTML = '';
        animatePanelBody();
      });
    });

    const submitBtn = panelBody.querySelector('#verdictSubmitBtn');
    submitBtn.addEventListener('click', () => {
      submitVerdict(submitBtn);
    });

    animatePanelBody();
  };

  const renderLawsuitMainMenu = () => {
    addBtn.hidden = true;
    activeLawsuitAction = null;
    activeProceedingAction = null;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    selectedOrganization = null;
    draftDefendantName = '';
    draftDescriptiveType = 'civil';
    draftEstablishedText = '';
    draftRulingItems = ['', '', ''];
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
                <i class="md-icon md-icon--md lawsuit-action-chevron" aria-hidden="true">chevron_right</i>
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
    addBtn.hidden = true;
    activeProceedingAction = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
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
        if (!subAction) return;

        activeProceedingAction = subAction;
        lawsuitParticipants = extractLawsuitParticipants();

        if (subAction.id === 'request_explanation') {
          draftDefendantName = lawsuitParticipants.defendant;
          renderRequestExplanationForm();
          return;
        }

        if (subAction.id === 'schedule_hearing') {
          renderScheduleHearingForm();
          return;
        }

        backBtn.hidden = false;
        titleEl.textContent = subAction.label;
        panelBody.innerHTML = '';
        animatePanelBody();
      });
    });

    animatePanelBody();
  };

  const renderLawsuitSubScreen = (action) => {
    activeLawsuitAction = action;
    backBtn.hidden = false;

    if (action.id === 'take') {
      activeProceedingAction = null;
      activeVerdictAction = null;
      activeRulingPickerIndex = null;
      isSelectingOrganization = false;
      selectedOrgSphere = null;
      titleEl.textContent = action.label;
      renderTakeLawsuitForm();
      return;
    }

    if (action.id === 'proceedings') {
      activeVerdictAction = null;
      activeRulingPickerIndex = null;
      if (activeProceedingAction) {
        if (activeProceedingAction.id === 'request_explanation') {
          if (selectedOrgSphere) {
            renderOrgSphereScreen(selectedOrgSphere);
          } else if (isSelectingOrganization) {
            renderOrganizationPicker();
          } else {
            renderRequestExplanationForm();
          }
          return;
        }
        if (activeProceedingAction.id === 'schedule_hearing') {
          renderScheduleHearingForm();
          return;
        }
        titleEl.textContent = activeProceedingAction.label;
        panelBody.innerHTML = '';
        animatePanelBody();
      } else {
        renderProceedingsMenu();
      }
      return;
    }

    if (action.id === 'close') {
      activeProceedingAction = null;
      isSelectingOrganization = false;
      selectedOrgSphere = null;

      if (activeVerdictAction) {
        if (activeVerdictAction.id === 'descriptive') {
          renderDescriptiveScreen();
          return;
        }
        if (activeVerdictAction.id === 'operative') {
          if (activeRulingPickerIndex !== null) {
            renderOperativePicker(activeRulingPickerIndex);
          } else {
            renderOperativeScreen();
          }
          return;
        }
        titleEl.textContent = activeVerdictAction.label;
        panelBody.innerHTML = '';
        animatePanelBody();
      } else {
        renderVerdictMenu();
      }
      return;
    }

    addBtn.hidden = true;
    activeProceedingAction = null;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    titleEl.textContent = action.label;
    panelBody.innerHTML = '';
    animatePanelBody();
  };

  backBtn.addEventListener('click', () => {
    if (selectedOrgSphere) {
      renderOrganizationPicker();
    } else if (isSelectingOrganization) {
      renderRequestExplanationForm();
    } else if (activeProceedingAction) {
      renderProceedingsMenu();
    } else if (activeRulingPickerIndex !== null) {
      renderOperativeScreen();
    } else if (activeVerdictAction) {
      renderVerdictMenu();
    } else if (activeLawsuitAction) {
      renderLawsuitMainMenu();
    }
  });

  const updatePanelContext = (userName) => {
    const isLawsuitsSection = window.location.pathname.includes('/forums/3395');
    const isJudgeLawsuitThread =
      window.location.pathname.includes('/threads/') &&
      Boolean(document.querySelector('[name^="gazar_judge_"]'));

    if (isJudgeLawsuitThread || isDevLawsuitThread()) {
      lawsuitParticipants = extractLawsuitParticipants();
      if (activeLawsuitAction) {
        renderLawsuitSubScreen(activeLawsuitAction);
      } else {
        renderLawsuitMainMenu();
      }
      return;
    }

    addBtn.hidden = true;
    activeLawsuitAction = null;
    activeProceedingAction = null;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    draftDescriptiveType = 'civil';
    draftEstablishedText = '';
    draftRulingItems = ['', '', ''];
    backBtn.hidden = true;

    if (isLawsuitsSection) {
      titleEl.textContent = `Привет, ${userName}! Свободные иски:`;
      const freeClaims = scanFreeLawsuits();

      if (freeClaims.length === 0) {
        panelBody.innerHTML = `
          <div class="panel-empty-state">
            <div class="panel-empty-icon" aria-hidden="true">
              <i class="md-icon">sentiment_dissatisfied</i>
            </div>
            <div class="panel-empty-title">Нет работы</div>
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
      <div class="panel-empty-state">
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

  const loadStorage = new Promise((resolve) => {
    chrome.storage.local.get(
      [
        'setupCompleted',
        'userName',
        'userNickName',
        'userSignature',
        'userTimeZone',
        'stickBottom',
        'panelOpen',
        'updateCheckCache',
        'devModeEnabled',
        'devAllowLawsuitWork'
      ],
      resolve
    );
  });

  Promise.all([waitForAllCss, loadStorage]).then(([, result]) => {
    devModeEnabled = Boolean(result.devModeEnabled);
    devAllowLawsuitWork = Boolean(result.devAllowLawsuitWork);
    savedUserNickName = result.userNickName || '';
    savedUserSignature = result.userSignature || '';
    savedUserTimeZone = result.userTimeZone || '';

    renderUpdateIndicator(result.updateCheckCache);

    if (result.setupCompleted && result.userName) {
      savedUserName = result.userName;
      panelBody.hidden = false;
      setupScreen.hidden = true;
      updatePanelContext(savedUserName);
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
          updatePanelContext(savedUserName);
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