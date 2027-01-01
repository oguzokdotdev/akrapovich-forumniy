(() => {
  const HEADER = `[CENTER][FONT=courier new][IMG width="274px"]https://cdn.jsdelivr.net/gh/oguzokdotdev/akrapovich-forumniy@b7bab65d4d469561d02d12a5195fe34be645d641/assets/akra-emblem.png[/IMG]
[IMG]https://cdn.jsdelivr.net/gh/oguzokdotdev/akrapovich-forumniy@b7bab65d4d469561d02d12a5195fe34be645d641/assets/akra-divider.png[/IMG][/FONT][/CENTER]`;

  const MONTHS_GENITIVE = [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря'
  ];

  const RULING_CATEGORIES = [
    {
      id: 'crimes',
      title: 'Раздел I. Преступления и ордера.',
      items: [
        'Признать гражданина Name Surname виновным в совершении преступления, предусмотренного ч. X ст. Y Уголовного Кодекса штата Tucson. ( гражданские )',
        'Признать сотрудника Organization — Name Surname виновным в нарушении ст. 7 Закона "О государственной службе штата Tucson" в связи с совершением преступления, предусмотренного ч. X ст. Y Уголовного Кодекса штата Tucson. ( госс )',
        'Признать гражданина Name Surname невиновным в совершении преступления, предусмотренного ч. X ст. Y Уголовного Кодекса штата Tucson.',
        'Выдать ордер на арест гражданина Name Surname с присвоением 1-6 уровня розыска и обязать правоохранительные органы штата Tucson произвести его арест.',
        'Выдать ордер на проведение обыска гражданина Name Surname и обязать правоохранительные органы штата Tucson провести его обыск.',
        'Освободить гражданина Name Surname из-под стражи в Maximum Security Prison в случае, если он там находится.',
        'Вынести гражданина Name Surname из базы разыскиваемых.'
      ]
    },
    {
      id: 'legality',
      title: 'Раздел II. Правомерность действий.',
      items: [
        'Признать действия гражданина Name Surname неправомерными в связи с непредоставлением доказательств.',
        'Признать действия гражданина Name Surname неправомерными в связи с нарушением ч. X ст. Y Какого-то Кодекса штата Tucson',
        'Признать действия гражданина Name Surname неправомерными в связи с нарушением ст. X Закона "О чём-то штата Tucson"',
        'Признать действия гражданина Name Surname правомерными.'
      ]
    },
    {
      id: 'gov_general',
      title: 'Раздел III. Гос. - общее',
      items: [
        'Признать сотрудника Organization — Name Surname виновным в нарушении ст. X Закона "О чём-то штата Tucson".',
        'Признать сотрудника Organization — Name Surname виновным в нарушении ст. 7 Закона "О государственной службе штата Tucson" в связи с нарушением ч. X ст. Y Н-ного Кодекса штата Tucson.'
      ]
    },
    {
      id: 'gov_disciplinary',
      title: 'Раздел IV. Гос. - дисциплинарка',
      items: [
        'Провести сотруднику Organization — Name Surname беседу на тему "Тема".',
        'Назначить сотруднику Organization — Name Surname дисциплинарную меру взыскания в виде предупреждения.',
        'Назначить сотруднику Organization — Name Surname дисциплинарную меру взыскания в виде выговора.',
        'Назначить сотруднику Organization — Name Surname дисциплинарную меру взыскания в виде двух выговоров.',
        'Отстранить сотрудника Organization — Name Surname от занимаемой им должности без права на восстановление.',
        'Снять с сотрудника Organization — Name Surname дисциплинарную меру взыскания в виде предупреждения.',
        'Снять с сотрудника Organization — Name Surname дисциплинарную меру взыскания в виде выговора.',
        'Снять с сотрудника Organization — Name Surname дисциплинарную меру взыскания в виде двух выговоров.',
        'Восстановить гражданина Name Surname на X порядковую должность в Organization.'
      ]
    },
    {
      id: 'mixed',
      title: 'Раздел V. Смешанные наказания и компенсация',
      items: [
        'Назначить гражданину Name Surname административный штраф в размере $X',
        'Назначить гражданину Name Surname исправительные работы на ферме/заводе в виде X стогов сена/деталей.',
        'Назначить гражданину Name Surname компенсацию морально-физического вреда в размере $X.',
        'Обязать X выплатить компенсацию морально-физического вреда в размере $X в течение 48 часов с момента вынесения постановления.'
      ]
    },
    {
      id: 'uncategorized',
      title: 'Без категории',
      items: [
        'Прекратить судопроизводство по исковому заявлению №N в связи с окончанием разбирательств.'
      ]
    }
  ];

  const WEEKLY_REPORT_TASKS = [
    { id: 'close_lawsuit', label: 'Закрытие 1 искового заявления', points: '2 балла' },
    { id: 'execute_warrant', label: 'Исполнение ордера на арест', points: '5 баллов' },
    { id: 'court_ss', label: 'Создание Скриншот-Ситуации на тему суда', points: '10 баллов' },
    { id: 'hearing_ingame', label: 'Проведение судебного заседания в игре', points: '5 баллов' },
    {
      id: 'hearing_discord',
      label: 'Проведение судебного заседания в конференции дискорд',
      points: '30 баллов'
    },
    { id: 'admin_meeting', label: 'Участие на собрании от следящей администрации', points: '7 баллов' },
    { id: 'grp', label: 'Участие/проведение ГРП', points: '10 баллов' },
    {
      id: 'close_leadership',
      label: 'Закрытие 1 искового заявления на руководство',
      points: '5 баллов'
    }
  ];

  const formatRpName = (raw) =>
    String(raw || '')
      .replace(/_/g, ' ')
      .replace(/[.,;]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const getCurrentDateParts = (timeZone) => {
    try {
      const options = { day: 'numeric', month: 'numeric', year: 'numeric' };
      if (timeZone) options.timeZone = timeZone;
      const parts = new Intl.DateTimeFormat('en-GB', options).formatToParts(new Date());
      return {
        day: Number(parts.find((p) => p.type === 'day')?.value || 1),
        month: Number(parts.find((p) => p.type === 'month')?.value || 1),
        year: Number(parts.find((p) => p.type === 'year')?.value || new Date().getFullYear())
      };
    } catch (e) {
      const now = new Date();
      return {
        day: now.getDate(),
        month: now.getMonth() + 1,
        year: now.getFullYear()
      };
    }
  };

  // Текущая дата и время строго по МСК (Europe/Moscow) для ФД ФБР
  const getMskDateParts = (date = new Date()) => {
    try {
      const parts = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(date);

      const getPart = (type, fallback) => parts.find((p) => p.type === type)?.value || fallback;
      const day = getPart('day', '01');
      const month = getPart('month', '01');
      const year = getPart('year', String(date.getFullYear()));
      const rawHour = getPart('hour', '00');
      const hour = rawHour === '24' ? '00' : rawHour;
      const minute = getPart('minute', '00');

      return {
        dateStr: `${day}.${month}.${year}`,
        timeStr: `${hour}:${minute}`,
        caseNumber: `${day}${month}${hour}${minute}`,
        year
      };
    } catch (e) {
      const pad = (n) => String(n).padStart(2, '0');
      const day = pad(date.getDate());
      const month = pad(date.getMonth() + 1);
      const year = String(date.getFullYear());
      const hour = pad(date.getHours());
      const minute = pad(date.getMinutes());

      return {
        dateStr: `${day}.${month}.${year}`,
        timeStr: `${hour}:${minute}`,
        caseNumber: `${day}${month}${hour}${minute}`,
        year
      };
    }
  };

  const parseDateParts = (dateStr) => {
    const match = String(dateStr || '').trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);
    if (!match) return null;
    const day = Number(match[1]);
    const month = Number(match[2]);
    let year = Number(match[3]);
    if (year < 100) year += 2000;
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    return { day, month, year };
  };

  const formatRussianLongDate = (dateStr, timeZone) => {
    const today = getCurrentDateParts(timeZone);
    const parsed = parseDateParts(dateStr) || today;

    const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
    const targetUtc = Date.UTC(parsed.year, parsed.month - 1, parsed.day);
    const diffDays = Math.round((todayUtc - targetUtc) / 86400000);

    const formatted = `${parsed.day} ${MONTHS_GENITIVE[parsed.month - 1]} ${parsed.year} года`;

    if (diffDays === 0) return `Сегодня, ${formatted}`;
    if (diffDays === 1) return `Вчера, ${formatted}`;
    return formatted;
  };

  const buildDescriptiveCivil = ({
    filingDate = '',
    plaintiffName = '',
    defendantName = '',
    timeZone = ''
  }) => {
    const datePhrase = formatRussianLongDate(filingDate, timeZone);
    const plaintiff = formatRpName(plaintiffName) || 'Nick Name';
    const defendant = formatRpName(defendantName) || 'Nick Name';

    return `${datePhrase}, гражданин ${plaintiff} подал исковое заявление в отношении гражданина ${defendant} по факту X.`;
  };

  const buildDescriptiveFederal = ({
    filingDate = '',
    plaintiffName = '',
    defendantName = '',
    organization = '',
    timeZone = ''
  }) => {
    const datePhrase = formatRussianLongDate(filingDate, timeZone);
    const plaintiff = formatRpName(plaintiffName) || 'nn';
    const defendant = formatRpName(defendantName) || 'nn';
    const org = String(organization || '').trim() || 'org';

    return `${datePhrase}, в ходе осуществления надзорной деятельности сотрудником правоохранительного органа штата Tucson — ${plaintiff}, им был выявлен факт неисполнения служебных обязанностей сотрудником ${org} — ${defendant}. Спящий сотрудник был обнаружен в неположенном для сна месте.`;
  };

  const buildTakeLawsuit = ({
    lawsuitNumber = '',
    date = '',
    responseHours = 24,
    userNickName = '',
    userSignature = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const signature = userSignature || '';

    return `${HEADER}
[RIGHT][FONT=courier new]Судейская коллегия штата Tucson
Судья ${nick}[/FONT][/RIGHT]
[CENTER]
[FONT=courier new]Доброго времени суток.
Принялся рассматривать дело №${lawsuitNumber}, ожидайте ответа в течение
${responseHours} часов.[/FONT]
[/CENTER]
[RIGHT][FONT=courier new]${date}
Подпись: ${signature}[/FONT][/RIGHT]`;
  };

  const buildRequestExplanation = ({
    lawsuitNumber = '',
    organization = '',
    defendantName = '',
    userNickName = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const judgeRpName = formatRpName(nick) || 'Nick Name судьи';
    const org = organization.trim() || 'ORGANIZATION';
    const defendant = formatRpName(defendantName) || 'Nick Name';

    return `${HEADER}
[RIGHT][FONT=courier new]Судейская коллегия штата Tucson
Судья ${nick}[/FONT][/RIGHT]
[CENTER]
[FONT=courier new]Рассмотрел представленные доказательства по делу №${lawsuitNumber}.

П О С Т А Н О В Л Я Ю:

1. Запросить видео-фиксацию и пояснения у сотрудника [I]${org} — ${defendant}.[/I]
2. Установить срок предоставления фиксации и пояснений — 24 часа.

Форма предоставления доказательств:
[SPOILER="Форма"]
To The Court Of The State of Tucson
To Judge - [I]${judgeRpName}[/I].
From - [I]${org}, ${defendant}[/I].

Предоставление пояснения.
Я, гражданин штата Туксон, предоставляю пояснение суду, согласно постановления.
Пояснение ситуации

К своим  словам, прикладываю видео-фиксацию
Видео-фиксация
[SPOILER="Time Codes"]
00:00 - начало ситуации
[/SPOILER]
Я, гражданин штата Туксон клянусь что сказаное мною в данном документе поданным мною в суд сказано правда и только правда. Доказательства не изменены.
[/SPOILER][/FONT][/CENTER]`;
  };

  const buildScheduleHearing = ({
    lawsuitNumber = '',
    filingDate = '',
    hearingDate = '',
    hearingTime = '',
    plaintiffName = '',
    defendantName = '',
    prosecutionLawyer = '',
    defenseLawyer = '',
    todayDate = '',
    userNickName = '',
    userSignature = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const judgeRpName = formatRpName(nick) || 'Nick Name';
    const plaintiff = formatRpName(plaintiffName) || 'Nick Name';
    const defendant = formatRpName(defendantName) || 'Nick Name';
    const prosLawyer = formatRpName(prosecutionLawyer);
    const defLawyer = formatRpName(defenseLawyer);
    const signature = userSignature || '';

    const prosLine = prosLawyer
      ? `${prosLawyer} - адвокат стороны обвинения;`
      : 'Адвокат стороны обвинения - отсутствует;';
    const defLine = defLawyer
      ? `${defLawyer} - адвокат стороны защиты.`
      : 'Адвокат стороны защиты - отсутствует.';

    return `${HEADER}
[RIGHT][FONT=courier new]Судейская коллегия штата Tucson
Судья ${nick}[/FONT][/RIGHT]
[CENTER]
[FONT=courier new]Я, судья [FONT=courier new]штата Tucson[/FONT], назначаю судебное заседание по исковому заявлению №${lawsuitNumber}, поступившего от ${filingDate} от гражданина ${plaintiff} на ${hearingDate} в ${hearingTime}, в зале суда №1.

Участники судебного процесса по исковому заявлению №${lawsuitNumber}:

1. ${judgeRpName} - судья;
2. ${plaintiff} - истец;
3. ${defendant} - ответчик;
4. ${prosLine}
5. ${defLine}

Всем участникам судебного процесса в обязательном порядке явиться на судебное заседание, в случае отсутствия на судебном заседании без причины, вы будете привлечены к ответственности.[/FONT]
[/CENTER]
[RIGHT][FONT=courier new]${todayDate}
Подпись: ${signature}[/FONT][/RIGHT]`;
  };

  const buildVerdict = ({
    lawsuitNumber = '',
    filingDate = '',
    plaintiffName = '',
    establishedText = '',
    rulingItems = [],
    userNickName = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const plaintiff = formatRpName(plaintiffName) || 'Nick Name';
    const establishedBlock = String(establishedText || '').trim();
    const cleanedItems = Array.isArray(rulingItems)
      ? rulingItems.map((item) => String(item || '').trim()).filter(Boolean)
      : [];
    const rulingBlock =
      cleanedItems.length > 0
        ? cleanedItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n')
        : '1.\n2.\n3.';

    return `${HEADER}
[RIGHT][FONT=courier new]Судейская коллегия штата Tucson
Судья ${nick}[/FONT][/RIGHT]
[CENTER]
[FONT=courier new]Я, судья штата Tucson, руководствуясь принципами справедливости, а также законами штата Tucson, выношу решение по исковому заявлению №${lawsuitNumber}, поступившего от ${filingDate} от гражданина ${plaintiff}.

У С Т А Н О В И Л:
${establishedBlock ? `\n${establishedBlock}\n` : '\n'}
[FONT=courier new]П О С Т А Н О В Л Я Ю:

${rulingBlock}[/FONT]

Приговор вступает в законную силу с момента его вынесения.
Дело по данному исковому делу считать закрытым с момента вынесения приговора.
Приговор подлежит обжалованию в [URL='https://forum.arizona-rp.com/forums/625/'][COLOR=rgb(247, 218, 100)]Кабинете Апелляции[/COLOR][/URL] в течении 5 рабочих дней.
Все судебные издержки по исполнению данного приговора покрываются за счет государства.
Судебные издержки по обжалованию приговора покрываются за счет осужденных и их законных представителей.[/FONT][/CENTER]`;
  };

  // Сборка заголовка и BBCode для федерального дела ФБР
  const buildFederalCase = ({
    agentName = '',
    agentPosition = '',
    assistantName = '',
    assistantPosition = '',
    informants = '',
    description = '',
    materials = [],
    accused = [],
    articles = [],
    signature = '',
    shortTitle = ''
  } = {}) => {
    const msk = getMskDateParts();
    const statusText = 'OPEN';
    const statusBb = '[COLOR=rgb(65, 168, 95)]OPEN[/COLOR]';

    const agent = String(agentName || '').trim() || 'None';
    const agentPos = String(agentPosition || '').trim();
    const caseOpenLine = agentPos ? `${agent} [${agentPos}]` : agent;

    const assistant = String(assistantName || '').trim();
    const assistantPos = String(assistantPosition || '').trim();
    const assistantLine = assistant
      ? assistantPos
        ? `${assistant} [${assistantPos}]`
        : assistant
      : 'None';

    const informantLine = String(informants || '').trim() || 'None';
    const descriptionBlock = String(description || '').trim() || 'None';

    // Материалы дела и прикреплённые таймкоды
    const validMaterials = (Array.isArray(materials) ? materials : [])
      .filter((m) => m && String(m.url || '').trim());
    const materialsLines = validMaterials.map((m, idx) => {
      const url = String(m.url || '').trim();
      const tcs = (Array.isArray(m.timecodes) ? m.timecodes : [])
        .filter((tc) => tc && (String(tc.time || '').trim() || String(tc.text || '').trim()))
        .map((tc) => `   ${String(tc.time || '').trim()} — ${String(tc.text || '').trim()}`);
      const suffix = validMaterials.length > 1 ? `-${idx + 1}` : '';
      const header = `[URL='${url}']www.fbi.gov/archive/${msk.caseNumber}/case-materials${suffix}.mp4[/URL]`;
      return tcs.length ? `${header}\n${tcs.join('\n')}` : header;
    });
    const materialsBlock = materialsLines.length ? materialsLines.join('\n\n') : 'None';

    // Обвиняемые и статьи
        const accusedList = (Array.isArray(accused) ? accused : [])
          .map((x) => String(x || '').trim())
          .filter(Boolean);
        const articlesList = (Array.isArray(articles) ? articles : [])
          .map((x) => String(x || '').trim())
          .filter(Boolean);
        const accusedLines = accusedList.length
          ? articlesList.length
            ? accusedList.flatMap((name) => articlesList.map((article) => `${name} - ${article}`))
            : accusedList.map((name) => `${name} - None`)
          : ['None'];

    const sig = String(signature || '').trim();
    const titleSummary = String(shortTitle || '').trim() || articlesList[0] || 'Нарушение';
    const title = `FBI | №${msk.caseNumber} | ${msk.year} | ${titleSummary} | ${statusText}`;

    const bbcode = `[TABLE width="100%"]
[TR]
[td][CENTER][B]FEDERAL BUREAU OF INVESTIGATION
 STATE TUCSON
 DEPARTMENT OF JUSTICE
[IMG width="74px"]https://cdn.jsdelivr.net/gh/oguzokdotdev/akrapovich-forumniy@d878155ff34adf80f186a72adc1a145d6d1f7b35/assets/akra-fbi.png[/IMG][/B][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][LEFT][B][FONT=courier new]DATE | NUMBER[/FONT][/B][/LEFT][/td]
[td][CENTER][B][FONT=courier new]${msk.dateStr}[/FONT][/B][/CENTER][/td]
[td][CENTER][FONT=courier new][B]${msk.caseNumber}[/B][/FONT][/CENTER][/td]
[/TR]
[TR]
[td][FONT=courier new][B]TIME | ADDRES TO[/B][/FONT][/td]
[td][CENTER][FONT=courier new][B]${msk.timeStr}[/B][/FONT][/CENTER][/td]
[td][CENTER][B][FONT=courier new]USA. WASHINGTON, DC 20535[/FONT][/B][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][CENTER][FONT=courier new][B]STATUS
${statusBb}[/B][/FONT][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][LEFT][FONT=courier new][B]CASE OPEN[/B][/FONT][/LEFT][/td]
[td][CENTER][FONT=courier new][B]${caseOpenLine}[/B][/FONT][/CENTER][/td]
[/TR]
[TR]
[td][LEFT][FONT=courier new][B]Assistant[/B][/FONT][/LEFT][/td]
[td][CENTER][B][FONT=courier new]${assistantLine}[/FONT][/B][/CENTER][/td]
[/TR]
[TR]
[td][LEFT][FONT=courier new][B]Informant[/B][/FONT][/LEFT][/td]
[td][CENTER][B][FONT=courier new]${informantLine}[/FONT][/B][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][CENTER][FONT=courier new][B][COLOR=rgb(163, 143, 132)]DESCRIPTION[/COLOR]
${descriptionBlock}[/B][/FONT]
[/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][CENTER][FONT=courier new][B][COLOR=rgb(163, 143, 132)]CASE MATERIALS[/COLOR][/B][/FONT]
[B][FONT=courier new]${materialsBlock}[/FONT][/B][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][CENTER][FONT=courier new][B][SIZE=7][COLOR=rgb(163, 143, 132)]ACCUSED[/COLOR][/SIZE][/B]
[B]${accusedList.length ? accusedList.join('\n') : 'None'}[/B][/FONT][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][CENTER][FONT=courier new][B]${accusedLines.join('\n')}[/B][/FONT][/CENTER][/td]
[/TR]
[/TABLE]
[TABLE width="100%"]
[TR]
[td][RIGHT][B][FONT=courier new]STAMP OF FIELD OFFICE:
[IMG width="147px"]https://cdn.jsdelivr.net/gh/oguzokdotdev/akrapovich-forumniy@d878155ff34adf80f186a72adc1a145d6d1f7b35/assets/akra-stamp.png[/IMG]
[B]Подпись:[/B] ${sig}[/FONT][/B][/RIGHT][/td]
[/TR]
[/TABLE]`;
    return { title, bbcode };
  };

  // Сборка заголовка и BBCode для передачи ФД в суд
  const buildTransferFederalCase = ({
    lawsuitNumber = '',
    caseUrl = '',
    additionalInfo = '',
    agentName = '',
    agentPosition = '',
    contactType = 'discord',
    contactValue = '',
    signature = ''
  } = {}) => {
    const msk = getMskDateParts();
    const num = String(lawsuitNumber || '').trim();
    const url = String(caseUrl || '').trim();
    const extra = String(additionalInfo || '').trim();
    const pos = String(agentPosition || '').trim();
    const name = formatRpName(agentName);
    const positionAndName = [pos, name].filter(Boolean).join(' ') || 'Должность Имя Фамилия';
    const sig = String(signature || '').trim();

    const contactTag = contactType === 'vk' ? 'VK' : 'Discord';
    const contactVal = String(contactValue || '').trim();
    const contactLine = contactVal
      ? `Контактные данные [${contactTag}]: ${contactVal}`
      : `Контактные данные [${contactTag}]:`;

    const linkBb = url ? `[URL='${url}']${url}[/URL]` : '';
    const extraLine = extra ? ` ${extra}` : '';

    const title = `Исковое заявление №${num}`;

    const bbcode = `[CENTER][SIZE=5][FONT=courier new]Исковое заявление №${num}[/FONT]
[/SIZE][/CENTER]
[SIZE=5][FONT=courier new]Я, сотрудник государственного правоохранительного органа штата Туксон, [U]${positionAndName}[/U], передаю федеральное дело - [I]${linkBb}[/I].
Дополнительная информация о федеральном деле:${extraLine}
${contactLine}
[/FONT][/SIZE]
[RIGHT][SIZE=5][FONT=courier new]Дата: ${msk.dateStr}
Подпись: ${sig}[/FONT][/SIZE][/RIGHT]`;

    return { title, bbcode };
  };

  const buildIssueRuling = ({
    rulingNumber = '',
    appealNumber = '',
    establishedText = '',
    determinedText = '',
    userNickName = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const rNum = String(rulingNumber || '').trim();
    const aNum = String(appealNumber || '').trim();
    const establishedBlock = String(establishedText || '').trim();
    const determinedBlock = String(determinedText || '').trim() || '1.\n2.\n3.';

    return `${HEADER}
[RIGHT][FONT=courier new]Судейская коллегия штата Tucson
Судья ${nick}[/FONT][/RIGHT]
[CENTER]
[FONT=courier new]Я, судья штата Tucson, руководствуясь принципами справедливости, а также законами штата Tucson, выношу определение №${rNum} по ходатайству/жалобе/уведомлению №${aNum}.

У С Т А Н О В И Л:
${establishedBlock ? `\n${establishedBlock}\n` : '\n'}
Исходя из вышеизложенного, а так же руководствуясь статьей 31 Конституции штата Tucson,

[FONT=courier new]О П Р Е Д Е Л Я Ю:

${determinedBlock}[/FONT]

Определение вступает в законную силу с момента его вынесения.
Определение подлежит обжалованию в [URL='https://forum.arizona-rp.com/forums/625/'][COLOR=rgb(247, 218, 100)]Кабинете Апелляции[/COLOR][/URL] в течение 5 рабочих дней.[/FONT][/CENTER]`;
  };

  const getCurrentWeekRange = (timeZone) => {
    const today = getCurrentDateParts(timeZone);
    const utcDate = new Date(Date.UTC(today.year, today.month - 1, today.day));
    const dayOfWeek = utcDate.getUTCDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

    const monday = new Date(utcDate.getTime() + diffToMonday * 86400000);
    const sunday = new Date(monday.getTime() + 6 * 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const fmt = (d) =>
      `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;

    return `${fmt(monday)} - ${fmt(sunday)}`;
  };

  const toLowerRoman = (num) => {
    const map = [
      [1000, 'm'],
      [900, 'cm'],
      [500, 'd'],
      [400, 'cd'],
      [100, 'c'],
      [90, 'xc'],
      [50, 'l'],
      [40, 'xl'],
      [10, 'x'],
      [9, 'ix'],
      [5, 'v'],
      [4, 'iv'],
      [1, 'i']
    ];
    let remaining = Math.max(1, Math.floor(num));
    let out = '';
    for (const [value, symbol] of map) {
      while (remaining >= value) {
        out += symbol;
        remaining -= value;
      }
    }
    return out;
  };

  const buildWeeklyReport = ({ userNickName = '', period = '', items = [] } = {}) => {
    const nick = String(userNickName || '').trim() || 'Nick_Name';
    const workPeriod = String(period || '').trim() || getCurrentWeekRange();

    const validItems = (Array.isArray(items) ? items : [])
      .map((item) => {
        const title =
          item?.taskId === 'custom'
            ? String(item?.customTitle || '').trim()
            : String(item?.title || '').trim();
        const proof = String(item?.proof || '').trim();
        return { title, proof };
      })
      .filter((item) => item.title || item.proof);

    const workBlock =
      validItems.length > 0
        ? validItems
            .map((item, idx) => {
              const header = (item.title || 'Выполненная работа').replace(/"/g, "'");
              const roman = toLowerRoman(idx + 1);
              return `[SPOILER="${roman}. ${header}"]\n${item.proof}[/SPOILER]`;
            })
            .join('\n')
        : 'i.';

    return `[CENTER][FONT=courier new]1. Ваш игровой никнейм: ${nick}
2. Дата проделанной работы: ${workPeriod}
3. Доказательства проделанной работы (по пунктам):
${workBlock}[/FONT][/CENTER]`;
  };

  globalThis.AkrapovichTemplates = {
    RULING_CATEGORIES,
    WEEKLY_REPORT_TASKS,
    formatRpName,
    formatRussianLongDate,
    getMskDateParts,
    getCurrentWeekRange,
    buildDescriptiveCivil,
    buildDescriptiveFederal,
    buildTakeLawsuit,
    buildRequestExplanation,
    buildScheduleHearing,
    buildVerdict,
    buildIssueRuling,
    buildWeeklyReport,
    buildFederalCase,
    buildTransferFederalCase
  };
})();