(() => {
  const modules = (globalThis.AkrapovichModules = globalThis.AkrapovichModules || {});

  const lawsuitActions = [
    { id: 'take', label: 'Взять в работу', icon: 'cases' },
    { id: 'proceedings', label: 'Судопроизводство', icon: 'account_balance' },
    { id: 'close', label: 'Вынести постановление', icon: 'gavel' }
  ];

  const proceedingsActions = [
    { id: 'request_explanation', label: 'Запросить пояснения', icon: 'photo_camera' },
    { id: 'issue_ruling', label: 'Вынести определение', icon: 'balance' },
    { id: 'schedule_hearing', label: 'Назначить судебное заседание', icon: 'groups', wide: true }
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

  // Локальное состояние модуля Судейской Коллегии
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
  let draftRulingNumber = '';
  let draftRulingAppealNumber = '';
  let draftRulingEstablished = '';
  let draftRulingDetermined = '';
  let weeklyReportDate = '';
  let weeklyReportItems = [{ taskId: '', title: '', customTitle: '', proof: '' }];
  let activeReportItemIndex = null;
  let isPickingReportTask = false;

  const isWeeklyReportThread = () =>
    /^\/threads\/11479205(?:\/|$)/i.test(window.location.pathname);

  const reset = () => {
    activeLawsuitAction = null;
    activeProceedingAction = null;
    activeVerdictAction = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    selectedOrganization = null;
    draftDefendantName = '';
    draftDescriptiveType = 'civil';
    draftEstablishedText = '';
    draftRulingItems = ['', '', ''];
    activeRulingPickerIndex = null;
    draftRulingNumber = '';
    draftRulingAppealNumber = '';
    draftRulingEstablished = '';
    draftRulingDetermined = '';
    activeReportItemIndex = null;
    isPickingReportTask = false;
  };

  const isDevLawsuitThread = (ctx) => {
    const html = document.documentElement;
    return (
      ctx.dev.enabled &&
      ctx.dev.allowLawsuitWork &&
      html.dataset.template === 'thread_view' &&
      html.dataset.containerKey === 'node-3395'
    );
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

  const formatClaimTitle = (rawTitle) => {
    const clean = rawTitle.trim();
    return clean.length > 27 ? `${clean.slice(0, 27)}...` : clean;
  };

  const createClaimCardHTML = (ctx, index, rawTitle, href) => {
    const displayTitle = formatClaimTitle(rawTitle);
    const { escapeAttr } = ctx.utils;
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

  const extractLawsuitParticipants = (ctx) => {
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

    const plaintiff = headerMatch ? ctx.utils.formatRpName(headerMatch[1]) : '';
    const headerDefendant = headerMatch ? ctx.utils.formatRpName(headerMatch[2]) : '';
    const accusedDefendant = accusedMatch ? ctx.utils.formatRpName(accusedMatch[1]) : '';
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

  const buildDescriptiveTemplate = (type, ctx) => {
    const templates = globalThis.AkrapovichTemplates;
    if (!templates) return '';

    const payload = {
      filingDate: lawsuitParticipants.filingDate,
      plaintiffName: lawsuitParticipants.plaintiff,
      defendantName: lawsuitParticipants.defendant,
      timeZone: ctx.user.timeZone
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

  const submitVerdict = (submitBtn, ctx) => {
    ctx.editor.handleTemplateSubmit(submitBtn, () => {
      const templates = globalThis.AkrapovichTemplates;
      if (!templates?.buildVerdict) return null;

      return templates.buildVerdict({
        lawsuitNumber: extractLawsuitNumber(),
        filingDate: lawsuitParticipants.filingDate,
        plaintiffName: lawsuitParticipants.plaintiff,
        establishedText: draftEstablishedText,
        rulingItems: draftRulingItems,
        userNickName: ctx.user.nickName
      });
    });
  };

  const renderTakeLawsuitForm = (ctx) => {
    ctx.addBtn.hidden = true;
    const defaultNumber = extractLawsuitNumber();
    const defaultDate = ctx.utils.getTodayFormattedDate(ctx.user.timeZone);
    let selectedHours = ctx.utils.getDefaultResponseHours(ctx.user.timeZone);

    ctx.panelBody.innerHTML = `
      <form class="akra-form" id="takeLawsuitForm" autocomplete="off">
        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="takeLawsuitNumber"
            name="lawsuitNumber"
            placeholder=" "
            value="${ctx.utils.escapeAttr(defaultNumber)}"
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
            value="${ctx.utils.escapeAttr(defaultDate)}"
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

    const form = ctx.panelBody.querySelector('#takeLawsuitForm');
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
      ctx.editor.handleTemplateSubmit(
        submitBtn,
        () => {
          const templates = globalThis.AkrapovichTemplates;
          if (!templates?.buildTakeLawsuit) return null;

          return templates.buildTakeLawsuit({
            lawsuitNumber: form.lawsuitNumber.value.trim(),
            date: form.lawsuitDate.value.trim(),
            responseHours: Number(selectedHours),
            userNickName: ctx.user.nickName,
            userSignature: ctx.user.signature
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

    ctx.animatePanelBody();
  };

  const renderOrgSphereScreen = (ctx, sphere) => {
    ctx.addBtn.hidden = true;
    selectedOrgSphere = sphere;
    isSelectingOrganization = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = sphere.fullTitle;

    const gridClass = sphere.layout === 'columns' ? 'org-items-columns' : 'org-items-featured';
    const isFourBelow = sphere.layout === 'featured' && sphere.items.length > 3;

    ctx.panelBody.innerHTML = `
      <div class="org-items-grid ${gridClass} ${isFourBelow ? 'is-compact' : ''}">
        ${sphere.items
          .map(
            (org, idx) => `
              <button
                type="button"
                class="proceedings-tile org-item-btn ${org.featured ? 'is-featured' : ''} ${sphere.accent && org.featured ? 'is-accent' : ''} ${selectedOrganization?.value === org.value ? 'is-selected' : ''}"
                data-org-index="${idx}"
              >
                <span class="org-item-label">${ctx.utils.formatTileLabelHtml(org.tileLabel)}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    ctx.panelBody.querySelectorAll('.org-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const org = sphere.items[Number(btn.dataset.orgIndex)];
        if (!org) return;

        selectedOrganization = {
          value: org.value,
          displayLabel: org.displayLabel,
          icon: sphere.icon
        };
        renderRequestExplanationForm(ctx);
      });
    });

    ctx.animatePanelBody();
  };

  const renderOrganizationPicker = (ctx) => {
    ctx.addBtn.hidden = true;
    selectedOrgSphere = null;
    isSelectingOrganization = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Выбор организации';

    ctx.panelBody.innerHTML = `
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

    ctx.panelBody.querySelectorAll('.org-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sphere = organizationSpheres.find((item) => item.id === btn.dataset.sphere);
        if (sphere) renderOrgSphereScreen(ctx, sphere);
      });
    });

    ctx.animatePanelBody();
  };

  const renderRequestExplanationForm = (ctx) => {
    ctx.addBtn.hidden = true;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Запросить пояснения';

    const orgLabel = selectedOrganization ? selectedOrganization.displayLabel : 'Выбор организации';
    const orgIcon = selectedOrganization ? selectedOrganization.icon : 'business';
    const { escapeAttr } = ctx.utils;

    ctx.panelBody.innerHTML = `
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

    const form = ctx.panelBody.querySelector('#requestExplanationForm');
    const defendantInput = form.querySelector('#reqDefendantName');
    const openOrgPickerBtn = form.querySelector('#openOrgPickerBtn');
    const submitBtn = form.querySelector('#reqSubmitBtn');

    defendantInput.addEventListener('input', () => {
      draftDefendantName = defendantInput.value;
    });

    openOrgPickerBtn.addEventListener('click', () => {
      draftDefendantName = defendantInput.value;
      renderOrganizationPicker(ctx);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      draftDefendantName = defendantInput.value;

      ctx.editor.handleTemplateSubmit(submitBtn, () => {
        const templates = globalThis.AkrapovichTemplates;
        if (!templates?.buildRequestExplanation) return null;

        return templates.buildRequestExplanation({
          lawsuitNumber: extractLawsuitNumber(),
          organization: selectedOrganization?.value || '',
          defendantName: form.defendantName.value.trim(),
          userNickName: ctx.user.nickName
        });
      });
    });

    ctx.animatePanelBody();
  };

  const renderScheduleHearingForm = (ctx) => {
    ctx.addBtn.hidden = true;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Назначить судебное заседание';

    const { escapeAttr, isValidDate, isValidTime, getTodayFormattedDate } = ctx.utils;

    ctx.panelBody.innerHTML = `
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

    const form = ctx.panelBody.querySelector('#scheduleHearingForm');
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

      ctx.editor.handleTemplateSubmit(submitBtn, () => {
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
          todayDate: getTodayFormattedDate(ctx.user.timeZone),
          userNickName: ctx.user.nickName,
          userSignature: ctx.user.signature
        });
      });
    });

    ctx.animatePanelBody();
  };

  const renderIssueRulingForm = (ctx) => {
    ctx.addBtn.hidden = true;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Вынести определение';

    const { escapeAttr } = ctx.utils;

    ctx.panelBody.innerHTML = `
      <form class="akra-form ruling-form" id="issueRulingForm" autocomplete="off">
        <div class="md-field-row">
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="rulingNumber"
              name="rulingNumber"
              placeholder=" "
              value="${escapeAttr(draftRulingNumber)}"
            >
            <label class="md-field-label" for="rulingNumber">Номер определения</label>
          </div>
          <div class="md-field md-field--floating">
            <input
              type="text"
              class="md-input"
              id="rulingAppealNumber"
              name="appealNumber"
              placeholder=" "
              value="${escapeAttr(draftRulingAppealNumber)}"
            >
            <label class="md-field-label" for="rulingAppealNumber">Номер обращения</label>
          </div>
        </div>

        <textarea
          class="md-textarea akra-textarea fd-textarea md-scrollbar"
          id="rulingEstablished"
          name="establishedText"
          placeholder="Установил..."
          spellcheck="true"
        >${escapeAttr(draftRulingEstablished)}</textarea>

        <textarea
          class="md-textarea akra-textarea fd-textarea md-scrollbar"
          id="rulingDetermined"
          name="determinedText"
          placeholder="Определил..."
          spellcheck="true"
        >${escapeAttr(draftRulingDetermined)}</textarea>

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="rulingSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = ctx.panelBody.querySelector('#issueRulingForm');
    const submitBtn = form.querySelector('#rulingSubmitBtn');

    form.rulingNumber.addEventListener('input', () => {
      draftRulingNumber = form.rulingNumber.value;
    });
    form.appealNumber.addEventListener('input', () => {
      draftRulingAppealNumber = form.appealNumber.value;
    });
    form.establishedText.addEventListener('input', () => {
      draftRulingEstablished = form.establishedText.value;
    });
    form.determinedText.addEventListener('input', () => {
      draftRulingDetermined = form.determinedText.value;
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      ctx.editor.handleTemplateSubmit(submitBtn, () => {
        const templates = globalThis.AkrapovichTemplates;
        if (!templates?.buildIssueRuling) return null;

        return templates.buildIssueRuling({
          rulingNumber: form.rulingNumber.value.trim(),
          appealNumber: form.appealNumber.value.trim(),
          establishedText: form.establishedText.value,
          determinedText: form.determinedText.value,
          userNickName: ctx.user.nickName
        });
      });
    });

    ctx.animatePanelBody();
  };

  const renderDescriptiveScreen = (ctx) => {
    ctx.addBtn.hidden = true;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Описательная часть';

    if (!draftEstablishedText.trim()) {
      draftEstablishedText = buildDescriptiveTemplate(draftDescriptiveType, ctx);
    }

    ctx.panelBody.innerHTML = `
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
        >${ctx.utils.escapeAttr(draftEstablishedText)}</textarea>
      </div>
    `;

    const form = ctx.panelBody.querySelector('#descriptiveForm');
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

        draftEstablishedText = buildDescriptiveTemplate(nextType, ctx);
        textarea.value = draftEstablishedText;
      });
    });

    ctx.animatePanelBody();
  };

  const renderOperativePicker = (ctx, rowIndex) => {
    const categories = globalThis.AkrapovichTemplates?.RULING_CATEGORIES || [];
    const currentValue = (draftRulingItems[rowIndex] || '').trim();
    const { escapeAttr } = ctx.utils;
    activeRulingPickerIndex = rowIndex;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = `Пункт №${rowIndex + 1}`;

    ctx.panelBody.innerHTML = `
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

    const picker = ctx.panelBody.querySelector('#operativePicker');
    ctx.bindScrollFade(picker);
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
        requestAnimationFrame(() => ctx.updateScrollFade(picker));
      });
    });

    picker.querySelectorAll('.operative-item-btn').forEach((itemBtn) => {
      itemBtn.addEventListener('click', () => {
        const cat = categories.find((c) => c.id === itemBtn.dataset.catId);
        const rawText = cat?.items[Number(itemBtn.dataset.itemIndex)];
        if (!rawText) return;

        draftRulingItems[rowIndex] = applyRulingPlaceholders(rawText);
        activeRulingPickerIndex = null;
        renderOperativeScreen(ctx);
      });
    });

    ctx.animatePanelBody();
  };

  const renderOperativeScreen = (ctx, scrollToBottom = false) => {
    const { escapeAttr } = ctx.utils;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.addBtn.hidden = false;
    ctx.addBtn.title = 'Добавить пункт';
    ctx.addBtn.setAttribute('aria-label', 'Добавить пункт');
    ctx.titleEl.textContent = 'Резолютивная часть';

    ctx.panelBody.innerHTML = `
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

    const list = ctx.panelBody.querySelector('#operativeList');
    ctx.bindScrollFade(list);

    list.querySelectorAll('.operative-select-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderOperativePicker(ctx, Number(btn.dataset.rowIndex));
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
        renderOperativeScreen(ctx);
      });
    });

    if (scrollToBottom) {
      list.scrollTop = list.scrollHeight;
      ctx.updateScrollFade(list);
    } else {
      ctx.animatePanelBody();
    }
  };

  const renderVerdictMenu = (ctx) => {
    ctx.addBtn.hidden = true;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Вынести постановление';

    ctx.panelBody.innerHTML = `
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

    ctx.panelBody.querySelectorAll('.proceedings-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subAction = verdictActions.find((item) => item.id === btn.dataset.verdict);
        if (!subAction) return;

        activeVerdictAction = subAction;
        lawsuitParticipants = extractLawsuitParticipants(ctx);

        if (subAction.id === 'descriptive') {
          renderDescriptiveScreen(ctx);
          return;
        }

        if (subAction.id === 'operative') {
          renderOperativeScreen(ctx);
          return;
        }

        ctx.backBtn.hidden = false;
        ctx.titleEl.textContent = subAction.label;
        ctx.panelBody.innerHTML = '';
        ctx.animatePanelBody();
      });
    });

    const submitBtn = ctx.panelBody.querySelector('#verdictSubmitBtn');
    submitBtn.addEventListener('click', () => {
      submitVerdict(submitBtn, ctx);
    });

    ctx.animatePanelBody();
  };

  const renderLawsuitMainMenu = (ctx) => {
    reset();
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = true;
    ctx.titleEl.textContent = getCleanThreadTitle();

    ctx.panelBody.innerHTML = `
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

    ctx.panelBody.querySelectorAll('.lawsuit-action-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = lawsuitActions.find((item) => item.id === btn.dataset.action);
        if (action) renderLawsuitSubScreen(ctx, action);
      });
    });

    ctx.animatePanelBody();
  };

  const renderProceedingsMenu = (ctx) => {
    ctx.addBtn.hidden = true;
    activeProceedingAction = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Судопроизводство';

    ctx.panelBody.innerHTML = `
      <div class="proceedings-grid proceedings-grid--with-wide">
        ${proceedingsActions
          .map((action) =>
            action.wide
              ? `
                <button type="button" class="lawsuit-action-card" data-proceeding="${action.id}">
                  <span class="lawsuit-action-icon" aria-hidden="true">
                    <i class="md-icon">${action.icon}</i>
                  </span>
                  <span class="lawsuit-action-label">${action.label}</span>
                  <i class="md-icon md-icon--md lawsuit-action-chevron" aria-hidden="true">chevron_right</i>
                </button>
              `
              : `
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

    ctx.panelBody.querySelectorAll('[data-proceeding]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subAction = proceedingsActions.find((item) => item.id === btn.dataset.proceeding);
        if (!subAction) return;

        activeProceedingAction = subAction;
        lawsuitParticipants = extractLawsuitParticipants(ctx);

        if (subAction.id === 'request_explanation') {
          draftDefendantName = lawsuitParticipants.defendant;
          renderRequestExplanationForm(ctx);
          return;
        }

        if (subAction.id === 'issue_ruling') {
          renderIssueRulingForm(ctx);
          return;
        }

        if (subAction.id === 'schedule_hearing') {
          renderScheduleHearingForm(ctx);
          return;
        }

        ctx.backBtn.hidden = false;
        ctx.titleEl.textContent = subAction.label;
        ctx.panelBody.innerHTML = '';
        ctx.animatePanelBody();
      });
    });

    ctx.animatePanelBody();
  };

  const renderLawsuitSubScreen = (ctx, action) => {
    activeLawsuitAction = action;
    ctx.backBtn.hidden = false;

    if (action.id === 'take') {
      activeProceedingAction = null;
      activeVerdictAction = null;
      activeRulingPickerIndex = null;
      isSelectingOrganization = false;
      selectedOrgSphere = null;
      ctx.titleEl.textContent = action.label;
      renderTakeLawsuitForm(ctx);
      return;
    }

    if (action.id === 'proceedings') {
      activeVerdictAction = null;
      activeRulingPickerIndex = null;
      if (activeProceedingAction) {
        if (activeProceedingAction.id === 'request_explanation') {
          if (selectedOrgSphere) {
            renderOrgSphereScreen(ctx, selectedOrgSphere);
          } else if (isSelectingOrganization) {
            renderOrganizationPicker(ctx);
          } else {
            renderRequestExplanationForm(ctx);
          }
          return;
        }
        if (activeProceedingAction.id === 'issue_ruling') {
          renderIssueRulingForm(ctx);
          return;
        }
        if (activeProceedingAction.id === 'schedule_hearing') {
          renderScheduleHearingForm(ctx);
          return;
        }
        ctx.titleEl.textContent = activeProceedingAction.label;
        ctx.panelBody.innerHTML = '';
        ctx.animatePanelBody();
      } else {
        renderProceedingsMenu(ctx);
      }
      return;
    }

    if (action.id === 'close') {
      activeProceedingAction = null;
      isSelectingOrganization = false;
      selectedOrgSphere = null;

      if (activeVerdictAction) {
        if (activeVerdictAction.id === 'descriptive') {
          renderDescriptiveScreen(ctx);
          return;
        }
        if (activeVerdictAction.id === 'operative') {
          if (activeRulingPickerIndex !== null) {
            renderOperativePicker(ctx, activeRulingPickerIndex);
          } else {
            renderOperativeScreen(ctx);
          }
          return;
        }
        ctx.titleEl.textContent = activeVerdictAction.label;
        ctx.panelBody.innerHTML = '';
        ctx.animatePanelBody();
      } else {
        renderVerdictMenu(ctx);
      }
      return;
    }

    ctx.addBtn.hidden = true;
    activeProceedingAction = null;
    activeVerdictAction = null;
    activeRulingPickerIndex = null;
    isSelectingOrganization = false;
    selectedOrgSphere = null;
    ctx.titleEl.textContent = action.label;
    ctx.panelBody.innerHTML = '';
    ctx.animatePanelBody();
  };

  const getWeeklyReportItemTitle = (item) => {
    if (!item) return '';
    if (item.taskId === 'custom') return String(item.customTitle || '').trim();
    return String(item.title || '').trim();
  };

  const countProofLines = (proof) =>
    String(proof || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean).length;

  const renderWeeklyReportTaskPicker = (ctx, rowIndex) => {
    const tasks = globalThis.AkrapovichTemplates?.WEEKLY_REPORT_TASKS || [];
    const currentItem = weeklyReportItems[rowIndex];
    const { escapeAttr } = ctx.utils;

    activeReportItemIndex = rowIndex;
    isPickingReportTask = true;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = `Задание — пункт №${rowIndex + 1}`;

    ctx.panelBody.innerHTML = `
      <div class="operative-picker md-scrollbar" id="reportTaskPicker">
        <div class="operative-cat-group is-open">
          <div class="operative-cat-items">
            ${tasks
              .map((task) => {
                const isSelected = currentItem?.taskId === task.id;
                return `
                  <button
                    type="button"
                    class="operative-item-btn report-task-btn ${isSelected ? 'is-selected' : ''}"
                    data-task-id="${escapeAttr(task.id)}"
                  >
                    <span class="report-task-label">${escapeAttr(task.label)}</span>
                    <span class="report-task-points">${escapeAttr(task.points)}</span>
                  </button>
                `;
              })
              .join('')}
            <button
              type="button"
              class="operative-item-btn report-task-btn ${currentItem?.taskId === 'custom' ? 'is-selected' : ''}"
              data-task-id="custom"
            >
              <span class="report-task-label">Свой пункт</span>
              <span class="report-task-points">вручную</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const picker = ctx.panelBody.querySelector('#reportTaskPicker');
    ctx.bindScrollFade(picker);

    picker.querySelectorAll('[data-task-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const taskId = btn.dataset.taskId;
        const item = weeklyReportItems[rowIndex];
        if (!item) return;

        if (taskId === 'custom') {
          item.taskId = 'custom';
          item.title = '';
        } else {
          const found = tasks.find((t) => t.id === taskId);
          if (!found) return;
          item.taskId = found.id;
          item.title = found.label;
          item.customTitle = '';
        }

        isPickingReportTask = false;
        renderWeeklyReportItemScreen(ctx, rowIndex);
      });
    });

    ctx.animatePanelBody();
  };

  const renderWeeklyReportItemScreen = (ctx, rowIndex) => {
    const item = weeklyReportItems[rowIndex];
    if (!item) {
      activeReportItemIndex = null;
      isPickingReportTask = false;
      renderWeeklyReportScreen(ctx);
      return;
    }

    const { escapeAttr } = ctx.utils;
    const isCustom = item.taskId === 'custom';
    const selectedLabel = isCustom
      ? 'Свой пункт'
      : item.title || 'Выберите задание...';

    activeReportItemIndex = rowIndex;
    isPickingReportTask = false;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = `Пункт №${rowIndex + 1}`;

    ctx.panelBody.innerHTML = `
      <div class="akra-form ruling-form">
        <button
          type="button"
          class="operative-select-btn report-item-select ${item.taskId ? '' : 'is-placeholder'}"
          id="reportSelectTaskBtn"
          title="${escapeAttr(selectedLabel)}"
        >
          <span class="operative-select-text">${escapeAttr(selectedLabel)}</span>
          <i class="md-icon md-icon--xs" aria-hidden="true">expand_more</i>
        </button>

        ${
          isCustom
            ? `
              <div class="md-field md-field--floating">
                <input
                  type="text"
                  class="md-input"
                  id="reportCustomTitle"
                  placeholder=" "
                  value="${escapeAttr(item.customTitle)}"
                >
                <label class="md-field-label" for="reportCustomTitle">Название пункта</label>
              </div>
            `
            : ''
        }

        <textarea
          class="md-textarea akra-textarea md-scrollbar"
          id="reportItemProof"
          placeholder="Ссылки или описание доказательств (можно по одной на строку)..."
          spellcheck="true"
        >${escapeAttr(item.proof)}</textarea>
      </div>
    `;

    ctx.panelBody.querySelector('#reportSelectTaskBtn').addEventListener('click', () => {
      renderWeeklyReportTaskPicker(ctx, rowIndex);
    });

    const customInput = ctx.panelBody.querySelector('#reportCustomTitle');
    if (customInput) {
      customInput.addEventListener('input', () => {
        item.customTitle = customInput.value;
      });
    }

    const proofInput = ctx.panelBody.querySelector('#reportItemProof');
    proofInput.addEventListener('input', () => {
      item.proof = proofInput.value;
    });

    ctx.animatePanelBody();
  };

  const renderWeeklyReportScreen = (ctx, scrollToBottom = false) => {
    const { escapeAttr } = ctx.utils;
    if (!weeklyReportDate) {
      weeklyReportDate =
        globalThis.AkrapovichTemplates?.getCurrentWeekRange?.(ctx.user.timeZone) || '';
    }
    if (!Array.isArray(weeklyReportItems) || weeklyReportItems.length === 0) {
      weeklyReportItems = [{ taskId: '', title: '', customTitle: '', proof: '' }];
    }

    activeReportItemIndex = null;
    isPickingReportTask = false;
    ctx.backBtn.hidden = true;
    ctx.addBtn.hidden = false;
    ctx.addBtn.title = 'Добавить пункт';
    ctx.addBtn.setAttribute('aria-label', 'Добавить пункт');
    ctx.titleEl.textContent = 'Еженедельный отчёт';

    ctx.panelBody.innerHTML = `
      <form class="akra-form report-form" id="weeklyReportForm" autocomplete="off">
        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="weeklyReportDate"
            name="reportDate"
            placeholder=" "
            value="${escapeAttr(weeklyReportDate)}"
          >
          <label class="md-field-label" for="weeklyReportDate">Дата проделанной работы</label>
        </div>

        <div class="operative-list md-scrollbar" id="weeklyReportList">
          ${weeklyReportItems
            .map((item, idx) => {
              const title = getWeeklyReportItemTitle(item);
              const hasTitle = Boolean(title);
              const display = hasTitle ? title : 'Выберите задание...';

              return `
                <div class="operative-row">
                  <div class="claim-index">${idx + 1}</div>
                  <button
                    type="button"
                    class="operative-select-btn report-row-btn ${hasTitle ? '' : 'is-placeholder'}"
                    data-report-open="${idx}"
                    title="${escapeAttr(display)}"
                  >
                    <span class="report-row-title">${escapeAttr(display)}</span>
                    <i class="md-icon md-icon--xs" aria-hidden="true">chevron_right</i>
                  </button>
                  <button
                    type="button"
                    class="operative-remove-btn"
                    data-report-remove="${idx}"
                    title="${weeklyReportItems.length > 1 ? 'Удалить пункт' : 'Очистить пункт'}"
                    aria-label="${weeklyReportItems.length > 1 ? 'Удалить пункт' : 'Очистить пункт'}"
                  >
                    <i class="md-icon md-icon--xs" aria-hidden="true">close</i>
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="weeklyReportSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">content_paste_go</i>
          <span>Вставить в ответ</span>
        </button>
      </form>
    `;

    const form = ctx.panelBody.querySelector('#weeklyReportForm');
    const dateInput = form.querySelector('#weeklyReportDate');
    const list = form.querySelector('#weeklyReportList');
    const submitBtn = form.querySelector('#weeklyReportSubmitBtn');

    ctx.bindScrollFade(list);

    dateInput.addEventListener('input', () => {
      weeklyReportDate = dateInput.value;
    });

    list.querySelectorAll('[data-report-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderWeeklyReportItemScreen(ctx, Number(btn.dataset.reportOpen));
      });
    });

    list.querySelectorAll('[data-report-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.reportRemove);
        if (weeklyReportItems.length > 1) {
          weeklyReportItems.splice(idx, 1);
        } else {
          weeklyReportItems[0] = { taskId: '', title: '', customTitle: '', proof: '' };
        }
        renderWeeklyReportScreen(ctx);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      weeklyReportDate = dateInput.value;

      ctx.editor.handleTemplateSubmit(submitBtn, () => {
        const templates = globalThis.AkrapovichTemplates;
        if (!templates?.buildWeeklyReport) return null;

        return templates.buildWeeklyReport({
          userNickName: ctx.user.nickName,
          period: weeklyReportDate,
          items: weeklyReportItems
        });
      });
    });

    if (scrollToBottom) {
      list.scrollTop = list.scrollHeight;
      ctx.updateScrollFade(list);
    } else {
      ctx.animatePanelBody();
    }
  };

  modules.judge = {
    storageKeys: [],

    reset,

    render(ctx) {
      if (isWeeklyReportThread()) {
        if (activeReportItemIndex !== null) {
          if (isPickingReportTask) {
            renderWeeklyReportTaskPicker(ctx, activeReportItemIndex);
          } else {
            renderWeeklyReportItemScreen(ctx, activeReportItemIndex);
          }
        } else {
          renderWeeklyReportScreen(ctx);
        }
        return;
      }

      const isLawsuitsSection = window.location.pathname.includes('/forums/3395');
      const isServiceCourtThread = /^court\s*\|\|/i.test(getCleanThreadTitle());
      const isJudgeLawsuitThread =
        window.location.pathname.includes('/threads/') &&
        Boolean(document.querySelector('[name^="gazar_judge_"]'));

      if ((isJudgeLawsuitThread || isDevLawsuitThread(ctx)) && !isServiceCourtThread) {
        lawsuitParticipants = extractLawsuitParticipants(ctx);
        if (activeLawsuitAction) {
          renderLawsuitSubScreen(ctx, activeLawsuitAction);
        } else {
          renderLawsuitMainMenu(ctx);
        }
        return;
      }

      reset();
      ctx.addBtn.hidden = true;
      ctx.backBtn.hidden = true;

      if (isLawsuitsSection) {
        ctx.titleEl.textContent = `Привет, ${ctx.user.name}! Свободные иски:`;
        const freeClaims = scanFreeLawsuits();

        if (freeClaims.length === 0) {
          ctx.panelBody.innerHTML = `
            <div class="panel-empty-state">
              <div class="panel-empty-icon" aria-hidden="true">
                <i class="md-icon">sentiment_dissatisfied</i>
              </div>
              <div class="panel-empty-title">Нет работы</div>
            </div>
          `;
          return;
        }

        ctx.panelBody.innerHTML = freeClaims
          .map((item, i) => createClaimCardHTML(ctx, i + 1, item.title, item.href))
          .join('');
        requestAnimationFrame(() => ctx.updateScrollFade(ctx.panelBody));
        return;
      }

      ctx.titleEl.textContent = `Привет, ${ctx.user.name}!`;
      ctx.panelBody.innerHTML = `
        <div class="panel-empty-state">
          Откройте раздел «Судебные иски» или тему с иском.
        </div>
      `;
    },

    handleBack(ctx) {
      if (isPickingReportTask && activeReportItemIndex !== null) {
        isPickingReportTask = false;
        renderWeeklyReportItemScreen(ctx, activeReportItemIndex);
        return true;
      }
      if (activeReportItemIndex !== null) {
        activeReportItemIndex = null;
        renderWeeklyReportScreen(ctx);
        return true;
      }
      if (selectedOrgSphere) {
        renderOrganizationPicker(ctx);
        return true;
      }
      if (isSelectingOrganization) {
        renderRequestExplanationForm(ctx);
        return true;
      }
      if (activeProceedingAction) {
        renderProceedingsMenu(ctx);
        return true;
      }
      if (activeRulingPickerIndex !== null) {
        renderOperativeScreen(ctx);
        return true;
      }
      if (activeVerdictAction) {
        renderVerdictMenu(ctx);
        return true;
      }
      if (activeLawsuitAction) {
        renderLawsuitMainMenu(ctx);
        return true;
      }
      return false;
    },

    handleAdd(ctx) {
      if (isWeeklyReportThread() && activeReportItemIndex === null && !isPickingReportTask) {
        weeklyReportItems.push({ taskId: '', title: '', customTitle: '', proof: '' });
        renderWeeklyReportScreen(ctx, true);
        return;
      }
      if (activeVerdictAction?.id !== 'operative' || activeRulingPickerIndex !== null) return;
      draftRulingItems.push('');
      renderOperativeScreen(ctx, true);
    }
  };
})();