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

  const FD_POST_THREAD_URL = 'https://forum.arizona-rp.com/forums/1532/post-thread';
  const FD_PENDING_STORAGE_KEY = 'pendingFdPost';
  const TRANSFER_FD_POST_THREAD_URL = 'https://forum.arizona-rp.com/forums/3395/post-thread';
  const TRANSFER_FD_PENDING_STORAGE_KEY = 'pendingTransferFdPost';

  const isFdPostThreadPage = () => /\/forums\/1532\/post-thread\/?$/i.test(window.location.pathname);
  const isTransferFdPostThreadPage = () => /\/forums\/3395\/post-thread\/?$/i.test(window.location.pathname);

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

  // Заглушки категорий для выбора закона и статьи (под замену реальной базой)
const fdArticleCategories = [
    {
      id: 'criminal',
      title: 'Уголовный Кодекс штата Туксон',
      items: [
        {
          label: 'Статья 63. Нападение',
          value: '63.1 НУК [Нападение, направленное на причинение вреда здоровью человека]'
        },
        {
          label: 'Статья 64. Незаконное лишение свободы или похищение человека (ч. 1)',
          value: '64.1 НУК [Похищение человека или лишение человека свободы передвижения в любой форме]'
        },
        {
          label: 'Статья 64. Незаконное лишение свободы или похищение человека (ч. 2)',
          value: '64.2 НУК [Деяние, предусмотренное частью первой этой статьи, совершенное группой лиц или организованной группой, или преступной организацией, или такое, что сопровождалось причинением страданий и вреда здоровью похищенного]'
        },
        {
          label: 'Статья 65. Захват заложников',
          value: '65.1 НУК [Захват или удержание человека в качестве заложника с целью побуждения родственников захваченного, государственных и коммерческих организаций, предприятий, учреждений, физического или должностного лица к совершению или воздержанию от совершения любого действия как условия освобождения заложника]'
        },
        {
          label: 'Статья 66. Проникновение в жилье',
          value: '66.1 НУК [Незаконное проникновение в жилье или в другое владение лица]'
        },
        {
          label: 'Статья 67. Препятствование профессиональной деятельности сотрудников средств массовой информации штата Туксон',
          value: '67.1 НУК [Незаконное изъятие собранных журналистом материалов и технических средств, которыми он пользовался в связи со своей профессиональной деятельностью, незаконный запрет освещения отдельных тем, критики власти, а также любые другие умышленные препятствия осуществлению сотрудником средств массовой информации штата Туксон своей профессиональной деятельности]'
        },
        {
          label: 'Статья 68*. Нарушение требований законодательства о труде',
          value: '68.1* НУК [Нарушение требований Трудового кодекса штата Туксон работником или работодателем государственной, коммерческой организации, учреждения, органа, которое нанесло вред правам, свободам и интересам отдельных граждан штата Туксон, государственным или общественным интересам]'
        },
        {
          label: 'Статья 69. Террористический акт (ч. 1)',
          value: '69.1 НУК [Террористический акт, то есть применение оружия, совершение взрыва или иных действий, которые создали опасность для жизни или здоровья граждан штата Туксон]'
        },
        {
          label: 'Статья 69. Террористический акт (ч. 2)',
          value: '69.2 НУК [Публичные призывы к совершению террористического акта]'
        },
        {
          label: 'Статья 70. Преступная группировка',
          value: '70.1 НУК [Участие (пребывание) в преступной группировке]'
        },
        {
          label: 'Статья 71. Заведомо ложное сообщение (вызов) об угрозе безопасности граждан штата Туксон',
          value: '71.1 НУК [Заведомо ложное сообщение (вызов) о подготовке взрыва, поджога или других действий, угрожающих гибелью людей или другими тяжелыми последствиями]'
        },
        {
          label: 'Статья 72. Хищение (кража, воровство) оружия и боевых припасов, ингредиентов',
          value: '72.1 НУК [Хищение (кража, воровство) оружия, боевых припасов, ингредиентов]'
        },
        {
          label: 'Статья 73. Незаконное обращение с оружием, боевыми припасами (материалами) (ч. 1)',
          value: '73.1 НУК [Ношение, хранение огнестрельного оружия, боевых припасов (материалов) без предусмотренного законом разрешения]'
        },
        {
          label: 'Статья 73. Незаконное обращение с оружием, боевыми припасами (материалами) (ч. 2)',
          value: '73.2 НУК [Продажа огнестрельного оружия, боевых припасов (материалов) не в предусмотренном для этого месте]'
        },
        {
          label: 'Статья 74. Незаконный оборот наркотических веществ (ч. 1)',
          value: '74.1 НУК [Лицо, которое приобрело или хранит, перевозит наркотические вещества]'
        },
        {
          label: 'Статья 74. Незаконный оборот наркотических веществ (ч. 2)',
          value: '74.2 НУК [Лицо, которое продает или передает наркотические вещества другим лицам]'
        },
        {
          label: 'Статья 75. Посев, выращивание или сбор наркотических веществ',
          value: '75.1 НУК [Лицо, которое садит, выращивает или собирает наркотические вещества]'
        },
        {
          label: 'Статья 76. Публичное употребление наркотических веществ',
          value: '76.1 НУК [Публичное употребление наркотических веществ в местах массового пребывания граждан штата Туксон]'
        },
        {
          label: 'Статья 77. Отмычки от тюремных дверей (ч. 1)',
          value: '77.1 НУК [Ношение, хранение, перевозка отмычек от тюремных дверей]'
        },
        {
          label: 'Статья 77. Отмычки от тюремных дверей (ч. 2)',
          value: '77.2 НУК [Продажа или передача отмычек от тюремных дверей другим лицам]'
        },
        {
          label: 'Статья 78. Пиратство',
          value: '78.1 НУК [Использование с целью получения материального вознаграждения или другой личной выгоды морского или наземного транспортного средства, применение насилия, ограбления или других враждебных действий в отношении водителя, пассажиров такого транспортного средства]'
        },
        {
          label: 'Статья 79. Незаконное обращение с оружием в условиях чрезвычайного или военного положения',
          value: '79.1 НУК [Ношение оружия в открытом виде или использование оружия в условиях чрезвычайного или военного положения]'
        },
        {
          label: 'Статья 80. Угон транспортного средства',
          value: '80.1 НУК [Незаконное завладение (угон) или попытка завладения транспортным средством]'
        },
        {
          label: 'Статья 81. Нарушение правил безопасности дорожного движения лицами, управляющими транспортными средствами',
          value: '81.1 НУК [Нарушение правил безопасности дорожного движения лицами, управляющими транспортными средствами, которые привели к причинению вреда здоровью человека]'
        },
        {
          label: 'Статья 82. Хулиганство (ч. 1)',
          value: '82.1 НУК [Хулиганство, оскорбление, агрессивное поведение в отношении других людей, нецензурная брань в местах массового пребывания граждан штата Туксон и другие подобные действия, нарушающие общественный порядок]'
        },
        {
          label: 'Статья 82. Хулиганство (ч. 2)',
          value: '82.2 НУК [Телефонное хулиганство, оскорбление, нецензурная брань при вызове полиции, скорой помощи]'
        },
        {
          label: 'Статья 83. Проникновение на охраняемую (закрытую) территорию',
          value: '83.1 НУК [Проникновение на охраняемую (закрытую) территорию либо пребывание на такой территории с нарушением установленного режима]'
        },
        {
          label: 'Статья 84. Массовые беспорядки (ч. 1)',
          value: '84.1 НУК [Публичный призыв к поджогам, погромам, уничтожению имущества, захвату зданий или сооружений]'
        },
        {
          label: 'Статья 84. Массовые беспорядки (ч. 2)',
          value: '84.2 НУК [Участие в массовых беспорядках, поджогах, погромах, уничтожения имущества, захвату зданий или сооружений]'
        },
        {
          label: 'Статья 85. Применение оружия во время участия в массовых акциях',
          value: '85.1 НУК [Лицо, применившее оружие во время участия в массовых акциях или другом массовом мероприятии]'
        },
        {
          label: 'Статья 86*. Пропаганда тоталитаризма',
          value: '86.1* НУК [Лицо, которое пропагандирует, отрицает или оправдывает национал-социалистический (нацистский) или коммунистический тоталитарный режим]'
        },
        {
          label: 'Статья 87*. Безосновательное привлечение к уголовной ответственности',
          value: '87.1* НУК [Сотрудник Министерства юстиции штата Туксон, который без определенных законом оснований присвоил невиновному лицу уровень розыска и арестовал его]'
        },
        {
          label: 'Статья 88. Отказ свидетеля давать показания',
          value: '88.1 НУК [Свидетель, отказавшийся без уважительной причины дать показания в суде штата Туксон, кроме отказа давать показания в отношении себя, членов своей семьи]'
        },
        {
          label: 'Статья 89*. Неисполнение или препятствование исполнению судебного решения',
          value: '89.1* НУК [Лицо, которое не исполнило принятое судом штата Туксон судебное решение или препятствовало его исполнению]'
        },
        {
          label: 'Статья 90. Уклонение от наказания, не связанного с арестом (ч. 1)',
          value: '90.1 НУК [Уклонение от уплаты штрафа или отказ от возмещения ущерба, или от наказания в виде лишения права занимать определенные должности или заниматься определенной деятельностью]'
        },
        {
          label: 'Статья 90. Уклонение от наказания, не связанного с арестом (ч. 2)',
          value: '90.2 НУК [Уклонение от отбывания наказания в виде исправительных работ]'
        },
        {
          label: 'Статья 91. Сокрытие и/или уничтожение улик',
          value: '91.1 НУК [Умышленное сокрытие и/или уничтожение улик, имеющих значение для раскрытия преступления]'
        },
        {
          label: 'Статья 92. Подозрение в нарушении действующего законодательства',
          value: '92.2 НУК [При подозрении в нарушении действующего законодательства]'
        },
        {
          label: 'Статья 93. Действия, направленные на насильственное изменение или свержения конституционного строя или на захват власти в штате Туксон',
          value: '93.1 НУК [Действия, совершенные с целью насильственного изменения или свержения конституционного строя или захвата государственной власти, а также заговор о совершении таких действий]'
        },
        {
          label: 'Статья 94. Неподчинение, сопротивление сотруднику Министерства юстиции штата Туксон (ч. 1)',
          value: '94.1 НУК [Неподчинение, сопротивление сотруднику Министерства юстиции штата Туксон при исполнении им служебных обязанностей]'
        },
        {
          label: 'Статья 94. Неподчинение, сопротивление сотруднику Министерства юстиции штата Туксон (ч. 2)',
          value: '94.2 НУК [Неподчинение, сопротивление совмещённые с угрозой насилия или применением насилия по отношению к сотруднику Министерства юстиции штата Туксон]'
        },
        {
          label: 'Статья 95. Самовольное присвоение полномочий или звания должностного лица',
          value: '95.1 НУК [Самовольное присвоение полномочий или звания должностного лица, связанное с использованием форменной одежды или служебного удостоверения сотрудника государственной организации, органа, учреждения]'
        },
        {
          label: 'Статья 96. Препятствие работе сотрудников Министерства здравоохранения штата Туксон',
          value: '96.1 НУК [Действия, препятствующие работе сотрудников Министерства здравоохранения штата Туксон]'
        },
        {
          label: 'Статья 97. Предложение или дача взятки должностному лицу',
          value: '97.1 НУК [Предложение или дача взятки должностному лицу]'
        },
        {
          label: 'Статья 98. Принятие предложения или получение взятки должностным лицом',
          value: '98.1 НУК [Принятие предложения или получение взятки должностным лицом]'
        },
        {
          label: 'Статья 100. Самовольное оставление воинской части или места службы',
          value: '100.1 НУК [Самовольное оставление воинской части или места службы военнослужащим штата Туксон с целью уклонения от военной службы, а также неявка с той же целью на службу, в том числе из отпуска или из лечебного учреждения]'
        },
        {
          label: 'Статья 101. Похищение, присвоение военнослужащим штата Туксон оружия, боевых припасов, транспортных средств или другого военного имущества',
          value: '101.1 НУК [Похищение, присвоение военнослужащим штата Туксон оружия, боевых припасов, транспортных средств или другого военного имущества с целью сбыта или передачи третьим лицам]'
        }
      ]
    },
    {
    id: 'gov_service',
    title: 'Закон "О государственной службе штата Туксон"',
    items: [
        {
          label: 'Статья 7. Сотрудникам запрещено нарушать действующее законодательство.',
          value: '7 НЗоГС [Сотрудникам запрещено нарушать действующее законодательство]'
        },
        {
          label: 'Статья 8. Сотрудникам запрещено использовать служебное положение в личных целях.',
          value: '8 НЗоГС [Сотрудникам запрещено использовать служебное положение в личных целях]'
        },
        {
          label: 'Статья 9. Сотрудникам запрещено проявлять неуважение к другим лицам.',
          value: '9 НЗоГС [Сотрудникам запрещено проявлять неуважение к другим лицам]'
        },
        {
          label: 'Статья 10. Сотрудникам запрещено вести оскорбительное общение с другими лицами.',
          value: '10 НЗоГС [Сотрудникам запрещено вести оскорбительное общение с другими лицами]'
        },
        {
          label: 'Статья 11. Сотрудникам запрещено открывать огонь из огнестрельного оружия, электрошокера без причины.',
          value: '11 НЗоГС [Сотрудникам запрещено открывать огонь из огнестрельного оружия, электрошокера без причины]'
        },
        {
          label: 'Статья 12. Сотрудникам запрещено иметь какие-либо связи с преступным миром.',
          value: '12 НЗоГС [Сотрудникам запрещено иметь какие-либо связи с преступным миром]'
        },
        {
          label: 'Статья 13. Сотрудникам запрещено заниматься своими личными делами в рабочее время.',
          value: '13 НЗоГС [Сотрудникам запрещено заниматься своими личными делами в рабочее время]'
        },
        {
          label: 'Статья 14. Сотрудникам запрещено находиться на различных видах торговых предприятий, игорных предприятий и иных общественных местах в служебной форме, если это не предусмотрено внутренними регламентирующими документами организаций.',
          value: '14 НЗоГС [Сотрудникам запрещено находиться на различных видах торговых предприятий, игорных предприятий и иных общественных местах в служебной форме, если это не предусмотрено внутренними регламентирующими документами организаций]'
        },
        {
          label: 'Статья 15. Сотрудникам Министерства Юстиции, Министерства Обороны запрещено вмешиваться в специальные операции без предварительного согласования с куратором данной специальной операции.',
          value: '15 НЗоГС [Сотрудникам Министерства Юстиции, Министерства Обороны запрещено вмешиваться в специальные операции без предварительного согласования с куратором данной специальной операции]'
        },
        {
          label: 'Статья 16. Запрещено нарушать установленные внутренними регламентирующими документами вашей организации правила строя.',
          value: '16 НЗоГС [Запрещено нарушать установленные внутренними регламентирующими документами вашей организации правила строя]'
        },
        {
          label: 'Статья 17. Сотрудникам Министерства Юстиции запрещено объявлять в розыск людей без причин или по статьям, которые не предусмотрены уголовным кодексом штата Туксон.',
          value: '17 НЗоГС [Сотрудникам Министерства Юстиции запрещено объявлять в розыск людей без причин или по статьям, которые не предусмотрены уголовным кодексом штата Туксон]'
        },
        {
          label: 'Статья 18. Сотрудникам Министерства Юстиции запрещено выносить преступника из списка подозреваемых без причины.',
          value: '18 НЗоГС [Сотрудникам Министерства Юстиции запрещено выносить преступника из списка подозреваемых без причины]'
        },
        {
          label: 'Статья 19. Сотрудникам Министерства Обороны запрещено находиться за пределами своей военной части.',
          value: '19 НЗоГС [Сотрудникам Министерства Обороны запрещено находиться за пределами своей военной части]'
        },
        {
          label: 'Статья 20. Сотрудникам запрещено каким-либо способом провоцировать других сотрудников.',
          value: '20 НЗоГС [Сотрудникам запрещено каким-либо способом провоцировать других сотрудников]'
        },
        {
          label: 'Статья 21. Сотрудникам запрещено использовать служебное транспортное средство в личных целях.',
          value: '21 НЗоГС [Сотрудникам запрещено использовать служебное транспортное средство в личных целях]'
        },
        {
          label: 'Статья 22. Сотрудникам запрещено использовать личное транспортное средство, находясь при исполнении служебных обязанностей.',
          value: '22 НЗоГС [Сотрудникам запрещено использовать личное транспортное средство, находясь при исполнении служебных обязанностей]'
        },
        {
          label: 'Статья 23. Запрещается неисполнение или ненадлежащее исполнение служебных обязанностей.',
          value: '23 НЗоГС [Запрещается неисполнение или ненадлежащее исполнение служебных обязанностей]'
        },
        {
          label: 'Статья 24. Сотрудникам запрещено обманывать собственное руководство.',
          value: '24 НЗоГС [Сотрудникам запрещено обманывать собственное руководство]'
        },
        {
          label: 'Статья 25. Сотрудники Министерства Юстиции обязаны соблюдать юрисдикцию своего департамента при выполнении своих служебных обязанностей.',
          value: '25 НЗоГС [Сотрудники Министерства Юстиции обязаны соблюдать юрисдикцию своего департамента при выполнении своих служебных обязанностей]'
        },
        {
          label: 'Статья 26. Сотрудникам запрещено употреблять спиртные напитки в рабочее время.',
          value: '26 НЗоГС [Сотрудникам запрещено употреблять спиртные напитки в рабочее время]'
        },
        {
          label: 'Статья 27. Сотрудникам федерального бюро расследования, которые состоят на 8 порядковой должности, запрещается снимать выговор без обоснованных на то причин.',
          value: '27 НЗоГС [Сотрудникам федерального бюро расследования, которые состоят на 8 порядковой должности, запрещается снимать выговор без обоснованных на то причин]'
        },
        {
          label: 'Статья 28. Сотрудникам государственных структур запрещено превышать или злоупотреблять своими должностными полномочиями.',
          value: '28 НЗоГС [Сотрудникам государственных структур запрещено превышать или злоупотреблять своими должностными полномочиями]'
        },
        {
          label: 'Статья 29. Сотрудник, который состоит в гос. фракции, обязан иметь мед. карту без пометок о прохождении лечения в психиатрическом учреждении и диагноза, свидетельствующего о наркозависимости больше 19.',
          value: '29 НЗоГС [Сотрудник, который состоит в гос. фракции, обязан иметь мед. карту без пометок о прохождении лечения в психиатрическом учреждении и диагноза, свидетельствующего о наркозависимости больше 19]'
        },
        {
          label: 'Статья 31. Сотрудникам запрещено носить аксессуары, перечень которых не предусмотрен статьей 30 настоящего Закона.',
          value: '31 НЗоГС [Сотрудникам запрещено носить аксессуары, перечень которых не предусмотрен статьей 30 настоящего Закона]'
        },
        {
          label: 'Статья 33. Запрещено обыскивать сотрудников федерального бюро расследований.',
          value: '33 НЗоГС [Запрещено обыскивать сотрудников федерального бюро расследований]'
        },
        {
          label: 'Статья 36. Сотрудникам запрещено не исполнять законные требования сотрудников федерального бюро расследований.',
          value: '36 НЗоГС [Сотрудникам запрещено не исполнять законные требования сотрудников федерального бюро расследований]'
        },
        {
          label: 'Статья 39. Сотруднику запрещено раскрывать сотрудника федерального бюро расследований под маскировкой или в специальной форме S.W.A.T. при любых обстоятельствах.',
          value: '39 НЗоГС [Сотруднику запрещено раскрывать сотрудника федерального бюро расследований под маскировкой или в специальной форме S.W.A.T. при любых обстоятельствах]'
        },
        {
          label: 'Статья 40. Сотрудникам запрещено находиться на территории или в офисе федерального бюро расследований без вызова или седьмой порядковой должности федерального бюро расследований и старше. Перед въездом на территорию данный сотрудник обязан уведомить сотрудника федерального бюро расследований, который осуществляет вызов в волну департамента.',
          value: '40 НЗоГС [Сотрудникам запрещено находиться на территории или в офисе федерального бюро расследований без вызова или седьмой порядковой должности федерального бюро расследований и старше. Перед въездом на территорию данный сотрудник обязан уведомить сотрудника федерального бюро расследований, который осуществляет вызов в волну департамента]'
        }
      ]
    }
  ];
  
  const getFdArticleLabel = (value) => {
    const val = String(value || '').trim();
    if (!val) return '';
    for (const cat of fdArticleCategories) {
      const found = cat.items.find((item) => item.value === val);
      if (found) return found.label;
    }
    return val;
  };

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

  const createEmptyFdDraft = () => ({
    shortTitle: '',
    assistantName: '',
    assistantPosition: '',
    informants: '',
    description: '',
    materials: [{ url: '', timecodes: [{ time: '', text: '' }] }],
    accused: [''],
    articles: ['']
  });

  const countFilledTimecodes = (material) =>
    (material?.timecodes || []).filter(
      (tc) => String(tc.time || '').trim() || String(tc.text || '').trim()
    ).length;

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

  // Заполнение заголовка темы при создании ФД на /forums/1532/post-thread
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
  let isCreatingFederalCase = false;
  let activeFederalCaseTab = 'info';
  let activeFdSubScreen = null;
  let fdDraft = createEmptyFdDraft();
  let isTransferringFederalCase = false;
  let transferFdDraft = { lawsuitNumber: '', caseUrl: '', additionalInfo: '' };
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
        isCreatingFederalCase = false;
        activeFederalCaseTab = 'info';
        activeFdSubScreen = null;
        fdDraft = createEmptyFdDraft();
        isTransferringFederalCase = false;
        transferFdDraft = { lawsuitNumber: '', caseUrl: '', additionalInfo: '' };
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
        updatePanelContext(savedUserName);
      }
    }
  });

  const animatePanelBody = () => {
    panelBody.classList.remove('panel-view-enter');
    void panelBody.offsetWidth;
    panelBody.classList.add('panel-view-enter');
    requestAnimationFrame(() => updateScrollFade(panelBody));
  };

  const buildCurrentFederalCase = () => {
    const templates = globalThis.AkrapovichTemplates;
    if (!templates?.buildFederalCase) return null;

    return templates.buildFederalCase({
      agentName: savedUserNickName || savedUserName,
      agentPosition: savedUserPosition,
      assistantName: fdDraft.assistantName,
      assistantPosition: fdDraft.assistantPosition,
      informants: fdDraft.informants,
      description: fdDraft.description,
      materials: fdDraft.materials,
      accused: fdDraft.accused,
      articles: fdDraft.articles,
      signature: savedUserSignature,
      shortTitle: fdDraft.shortTitle || ''
    });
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
    if (isCreatingFederalCase && activeFdSubScreen?.type === 'timecodes') {
      const material = fdDraft.materials[activeFdSubScreen.materialIndex];
      if (!material) return;
      material.timecodes.push({ time: '', text: '' });
      renderFdTimecodesScreen(activeFdSubScreen.materialIndex, true);
      return;
    }

    if (activeVerdictAction?.id !== 'operative' || activeRulingPickerIndex !== null) return;
    draftRulingItems.push('');
    renderOperativeScreen(true);
  });

  const renderFdTimecodesScreen = (materialIndex, scrollToBottom = false) => {
    const material = fdDraft.materials[materialIndex];
    if (!material) {
      activeFdSubScreen = null;
      renderCreateFederalCaseMenu();
      return;
    }

    if (!Array.isArray(material.timecodes) || material.timecodes.length === 0) {
      material.timecodes = [{ time: '', text: '' }];
    }

    isCreatingFederalCase = true;
    activeFdSubScreen = { type: 'timecodes', materialIndex };
    backBtn.hidden = false;
    addBtn.hidden = false;
    addBtn.title = 'Добавить таймкод';
    addBtn.setAttribute('aria-label', 'Добавить таймкод');
    titleEl.textContent = `Таймкоды — видео №${materialIndex + 1}`;

    panelBody.innerHTML = `
      <div class="fd-timecode-list md-scrollbar" id="fdTimecodeList">
        ${material.timecodes
          .map(
            (tc, idx) => `
              <div class="fd-timecode-row" data-tc-index="${idx}">
                <div class="md-field md-field--floating fd-timecode-time">
                  <input
                    type="text"
                    class="md-input"
                    id="fdTcTime_${idx}"
                    data-tc-field="time"
                    inputmode="numeric"
                    maxlength="8"
                    placeholder=" "
                    value="${escapeAttr(tc.time)}"
                  >
                  <label class="md-field-label" for="fdTcTime_${idx}">Время</label>
                </div>
                <div class="md-field md-field--floating fd-timecode-desc">
                  <input
                    type="text"
                    class="md-input"
                    id="fdTcText_${idx}"
                    data-tc-field="text"
                    placeholder=" "
                    value="${escapeAttr(tc.text)}"
                  >
                  <label class="md-field-label" for="fdTcText_${idx}">Описание</label>
                </div>
                <button
                  type="button"
                  class="operative-remove-btn"
                  data-tc-remove="${idx}"
                  title="${material.timecodes.length > 1 ? 'Удалить таймкод' : 'Очистить таймкод'}"
                  aria-label="${material.timecodes.length > 1 ? 'Удалить таймкод' : 'Очистить таймкод'}"
                >
                  <i class="md-icon md-icon--xs" aria-hidden="true">close</i>
                </button>
              </div>
            `
          )
          .join('')}
      </div>
    `;

    const list = panelBody.querySelector('#fdTimecodeList');
    bindScrollFade(list);

    list.querySelectorAll('.fd-timecode-row').forEach((row) => {
      const idx = Number(row.dataset.tcIndex);
      row.querySelectorAll('[data-tc-field]').forEach((input) => {
        input.addEventListener('input', () => {
          const field = input.dataset.tcField;
          if (material.timecodes[idx]) {
            material.timecodes[idx][field] = input.value;
          }
        });
      });
    });

    list.querySelectorAll('[data-tc-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.tcRemove);
        if (material.timecodes.length > 1) {
          material.timecodes.splice(idx, 1);
        } else {
          material.timecodes[0] = { time: '', text: '' };
        }
        renderFdTimecodesScreen(materialIndex);
      });
    });

    if (scrollToBottom) {
      list.scrollTop = list.scrollHeight;
      updateScrollFade(list);
    } else {
      animatePanelBody();
    }
  };

const renderFdArticlePicker = (rowIndex) => {
    const currentValue = String(fdDraft.articles[rowIndex] || '').trim();
    isCreatingFederalCase = true;
    activeFdSubScreen = { type: 'article_picker', rowIndex };
    addBtn.hidden = true;
    backBtn.hidden = false;
    titleEl.textContent = `Статья №${rowIndex + 1}`;

    panelBody.innerHTML = `
      <div class="operative-picker md-scrollbar" id="fdArticlePicker">
        ${fdArticleCategories
          .map(
            (cat) => `
              <div class="operative-cat-group" data-cat-id="${escapeAttr(cat.id)}">
                <button type="button" class="operative-cat-btn" aria-expanded="false">
                  <span>${escapeAttr(cat.title)}</span>
                  <i class="md-icon md-icon--sm operative-cat-chevron" aria-hidden="true">expand_more</i>
                </button>
                <div class="operative-cat-items">
                  ${cat.items
                    .map((item, itemIdx) => {
                      const isSelected = currentValue && currentValue === item.value;
                      return `
                        <button
                          type="button"
                          class="operative-item-btn ${isSelected ? 'is-selected' : ''}"
                          data-cat-id="${escapeAttr(cat.id)}"
                          data-item-index="${itemIdx}"
                        >
                          ${escapeAttr(item.label)}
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

    const picker = panelBody.querySelector('#fdArticlePicker');
    bindScrollFade(picker);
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
        requestAnimationFrame(() => updateScrollFade(picker));
      });
    });

    picker.querySelectorAll('.operative-item-btn').forEach((itemBtn) => {
      itemBtn.addEventListener('click', () => {
        const cat = fdArticleCategories.find((c) => c.id === itemBtn.dataset.catId);
        const articleItem = cat?.items[Number(itemBtn.dataset.itemIndex)];
        if (!articleItem) return;

        fdDraft.articles[rowIndex] = articleItem.value;
        activeFdSubScreen = null;
        activeFederalCaseTab = 'accused';
        renderCreateFederalCaseMenu();
      });
    });

    animatePanelBody();
  };

  const renderFdMaterialsRows = (container, scrollPane) => {
    container.innerHTML = fdDraft.materials
      .map((material, idx) => {
        const isLast = idx === fdDraft.materials.length - 1;
        const tcCount = countFilledTimecodes(material);
        const inputId = idx === 0 ? 'fdVideoLink' : `fdVideoLink_${idx}`;

        return `
          <div class="fd-entry-row" data-material-index="${idx}">
            <div class="md-field md-field--floating">
              <input
                type="url"
                class="md-input"
                id="${inputId}"
                data-material-url="${idx}"
                placeholder=" "
                value="${escapeAttr(material.url)}"
              >
              <label class="md-field-label" for="${inputId}">Ссылка на видео</label>
            </div>
            <button
              type="button"
              class="fd-icon-btn ${tcCount > 0 ? 'has-badge' : ''}"
              data-material-timecodes="${idx}"
              title="${tcCount > 0 ? `Таймкоды (${tcCount})` : 'Добавить таймкоды'}"
              aria-label="${tcCount > 0 ? `Таймкоды (${tcCount})` : 'Добавить таймкоды'}"
            >
              <i class="md-icon md-icon--sm" aria-hidden="true">timer</i>
              ${tcCount > 0 ? `<span class="fd-icon-badge" aria-hidden="true">${tcCount}</span>` : ''}
            </button>
            ${
              isLast
                ? `
                  <button
                    type="button"
                    class="fd-icon-btn"
                    data-material-add
                    title="Добавить видео"
                    aria-label="Добавить видео"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">add</i>
                  </button>
                `
                : `
                  <button
                    type="button"
                    class="fd-icon-btn fd-icon-btn--remove"
                    data-material-remove="${idx}"
                    title="Удалить видео"
                    aria-label="Удалить видео"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">close</i>
                  </button>
                `
            }
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-material-url]').forEach((input) => {
      input.addEventListener('input', () => {
        const idx = Number(input.dataset.materialUrl);
        if (fdDraft.materials[idx]) {
          fdDraft.materials[idx].url = input.value;
        }
      });
    });

    container.querySelectorAll('[data-material-timecodes]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.materialTimecodes);
        renderFdTimecodesScreen(idx);
      });
    });

    const addMaterialBtn = container.querySelector('[data-material-add]');
    if (addMaterialBtn) {
      addMaterialBtn.addEventListener('click', () => {
        fdDraft.materials.push({ url: '', timecodes: [{ time: '', text: '' }] });
        renderFdMaterialsRows(container, scrollPane);
        const lastInput = container.querySelector(
          `[data-material-url="${fdDraft.materials.length - 1}"]`
        );
        lastInput?.focus();
      });
    }

    container.querySelectorAll('[data-material-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.materialRemove);
        if (fdDraft.materials.length > 1) {
          fdDraft.materials.splice(idx, 1);
        } else {
          fdDraft.materials[0] = { url: '', timecodes: [{ time: '', text: '' }] };
        }
        renderFdMaterialsRows(container, scrollPane);
      });
    });

    requestAnimationFrame(() => updateScrollFade(scrollPane));
  };

  const renderFdAccusedRows = (container, scrollPane) => {
    container.innerHTML = fdDraft.accused
      .map((name, idx) => {
        const isLast = idx === fdDraft.accused.length - 1;
        const inputId = idx === 0 ? 'fdAccusedName' : `fdAccusedName_${idx}`;

        return `
          <div class="fd-entry-row" data-accused-index="${idx}">
            <div class="md-field md-field--floating">
              <input
                type="text"
                class="md-input"
                id="${inputId}"
                data-accused-name="${idx}"
                placeholder=" "
                value="${escapeAttr(name)}"
              >
              <label class="md-field-label" for="${inputId}">Имя обвиняемого</label>
            </div>
            ${
              isLast
                ? `
                  <button
                    type="button"
                    class="fd-icon-btn"
                    data-accused-add
                    title="Добавить обвиняемого"
                    aria-label="Добавить обвиняемого"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">add</i>
                  </button>
                `
                : `
                  <button
                    type="button"
                    class="fd-icon-btn fd-icon-btn--remove"
                    data-accused-remove="${idx}"
                    title="Удалить обвиняемого"
                    aria-label="Удалить обвиняемого"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">close</i>
                  </button>
                `
            }
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-accused-name]').forEach((input) => {
      input.addEventListener('input', () => {
        const idx = Number(input.dataset.accusedName);
        fdDraft.accused[idx] = input.value;
      });
    });

    const addAccusedBtn = container.querySelector('[data-accused-add]');
    if (addAccusedBtn) {
      addAccusedBtn.addEventListener('click', () => {
        fdDraft.accused.push('');
        renderFdAccusedRows(container, scrollPane);
        const lastInput = container.querySelector(
          `[data-accused-name="${fdDraft.accused.length - 1}"]`
        );
        lastInput?.focus();
      });
    }

    container.querySelectorAll('[data-accused-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.accusedRemove);
        if (fdDraft.accused.length > 1) {
          fdDraft.accused.splice(idx, 1);
        } else {
          fdDraft.accused[0] = '';
        }
        renderFdAccusedRows(container, scrollPane);
      });
    });

    requestAnimationFrame(() => updateScrollFade(scrollPane));
  };

  const renderFdArticleRows = (container, scrollPane) => {
    container.innerHTML = fdDraft.articles
      .map((article, idx) => {
        const isLast = idx === fdDraft.articles.length - 1;
        const hasValue = Boolean(String(article || '').trim());
        const display = hasValue ? getFdArticleLabel(article) : 'Выберите закон и статью...';

        return `
          <div class="fd-entry-row" data-article-index="${idx}">
            <button
              type="button"
              class="operative-select-btn fd-article-select ${hasValue ? '' : 'is-placeholder'}"
              data-article-select="${idx}"
              title="${escapeAttr(display)}"
            >
              <span class="operative-select-text">${escapeAttr(display)}</span>
              <i class="md-icon md-icon--xs" aria-hidden="true">expand_more</i>
            </button>
            ${
              isLast
                ? `
                  <button
                    type="button"
                    class="fd-icon-btn"
                    data-article-add
                    title="Добавить статью"
                    aria-label="Добавить статью"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">add</i>
                  </button>
                `
                : `
                  <button
                    type="button"
                    class="fd-icon-btn fd-icon-btn--remove"
                    data-article-remove="${idx}"
                    title="Удалить статью"
                    aria-label="Удалить статью"
                  >
                    <i class="md-icon md-icon--sm" aria-hidden="true">close</i>
                  </button>
                `
            }
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-article-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.articleSelect);
        renderFdArticlePicker(idx);
      });
    });

    const addArticleBtn = container.querySelector('[data-article-add]');
    if (addArticleBtn) {
      addArticleBtn.addEventListener('click', () => {
        fdDraft.articles.push('');
        renderFdArticleRows(container, scrollPane);
      });
    }

    container.querySelectorAll('[data-article-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.articleRemove);
        if (fdDraft.articles.length > 1) {
          fdDraft.articles.splice(idx, 1);
        } else {
          fdDraft.articles[0] = '';
        }
        renderFdArticleRows(container, scrollPane);
      });
    });

    requestAnimationFrame(() => updateScrollFade(scrollPane));
  };

  const renderCreateFederalCaseMenu = () => {
    isCreatingFederalCase = true;
    activeFdSubScreen = null;
    addBtn.hidden = true;
    backBtn.hidden = false;
    titleEl.textContent = 'Создание федерального дела';

    const isPostThreadPage = isFdPostThreadPage();
    const actionIcon = isPostThreadPage ? 'content_paste_go' : 'add';
    const actionLabel = isPostThreadPage ? 'Вставить в ответ' : 'Создать';

    panelBody.innerHTML = `
      <div class="fd-layout">
        <div class="md-segmented md-segmented--triple" id="fdTabs" data-selected="${activeFederalCaseTab}" role="tablist" aria-label="Разделы федерального дела">
          <span class="md-segmented-thumb" aria-hidden="true"></span>
          <button
            type="button"
            class="md-segmented-option ${activeFederalCaseTab === 'info' ? 'is-active' : ''}"
            data-tab="info"
            role="tab"
            aria-selected="${activeFederalCaseTab === 'info'}"
          >
            Инфо
          </button>
          <button
            type="button"
            class="md-segmented-option ${activeFederalCaseTab === 'materials' ? 'is-active' : ''}"
            data-tab="materials"
            role="tab"
            aria-selected="${activeFederalCaseTab === 'materials'}"
          >
            Материалы
          </button>
          <button
            type="button"
            class="md-segmented-option ${activeFederalCaseTab === 'accused' ? 'is-active' : ''}"
            data-tab="accused"
            role="tab"
            aria-selected="${activeFederalCaseTab === 'accused'}"
          >
            Обвиняемые
          </button>
        </div>

        <div class="fd-panes">
          <div class="fd-pane fd-pane--info md-scrollbar" data-fd-panel="info" ${activeFederalCaseTab === 'info' ? '' : 'hidden'}>
            <div class="md-field md-field--floating">
              <input type="text" class="md-input" id="fdShortTitle" placeholder=" " value="${escapeAttr(fdDraft.shortTitle)}">
              <label class="md-field-label" for="fdShortTitle">Название</label>
            </div>

            <div class="md-field-row">
              <div class="md-field md-field--floating">
                <input type="text" class="md-input" id="fdAssistantName" placeholder=" " value="${escapeAttr(fdDraft.assistantName)}">
                <label class="md-field-label" for="fdAssistantName">Assistant</label>
              </div>
              <div class="md-field md-field--floating">
                <input type="text" class="md-input" id="fdAssistantPosition" placeholder=" " value="${escapeAttr(fdDraft.assistantPosition)}">
                <label class="md-field-label" for="fdAssistantPosition">Должность</label>
              </div>
            </div>

            <div class="md-field md-field--floating">
              <input type="text" class="md-input" id="fdInformants" placeholder=" " value="${escapeAttr(fdDraft.informants)}">
              <label class="md-field-label" for="fdInformants">Информаторы</label>
            </div>
          </div>

          <div class="fd-pane md-scrollbar" data-fd-panel="materials" ${activeFederalCaseTab === 'materials' ? '' : 'hidden'}>
            <div class="fd-section fd-section--grow">
              <span class="fd-section-label">Описание</span>
              <textarea
                class="md-textarea akra-textarea fd-textarea md-scrollbar"
                id="fdDescription"
                placeholder="Полное описание ситуации в официально-деловом стиле..."
                spellcheck="true"
              >${escapeAttr(fdDraft.description)}</textarea>
            </div>

            <div class="fd-section">
              <span class="fd-section-label">Материалы дела</span>
              <div class="fd-rows" id="fdMaterialsList"></div>
            </div>
          </div>

          <div class="fd-pane md-scrollbar" data-fd-panel="accused" ${activeFederalCaseTab === 'accused' ? '' : 'hidden'}>
            <div class="fd-section">
              <span class="fd-section-label">Обвиняемые</span>
              <div class="fd-rows" id="fdAccusedList"></div>
            </div>

            <div class="fd-section">
              <span class="fd-section-label">Статьи</span>
              <div class="fd-rows" id="fdArticlesList"></div>
            </div>
          </div>
        </div>

        <button type="button" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="fdSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">${actionIcon}</i>
          <span>${actionLabel}</span>
        </button>
      </div>
    `;

    const shortTitleInput = panelBody.querySelector('#fdShortTitle');
    const assistantNameInput = panelBody.querySelector('#fdAssistantName');
    const assistantPositionInput = panelBody.querySelector('#fdAssistantPosition');
    const informantsInput = panelBody.querySelector('#fdInformants');
    const descriptionInput = panelBody.querySelector('#fdDescription');
    const fdSubmitBtn = panelBody.querySelector('#fdSubmitBtn');
    const panes = panelBody.querySelectorAll('.fd-pane');
    const materialsPane = panelBody.querySelector('[data-fd-panel="materials"]');
    const accusedPane = panelBody.querySelector('[data-fd-panel="accused"]');

    panes.forEach(bindScrollFade);

    shortTitleInput.addEventListener('input', () => {
      fdDraft.shortTitle = shortTitleInput.value;
    });
    assistantNameInput.addEventListener('input', () => {
      fdDraft.assistantName = assistantNameInput.value;
    });
    assistantPositionInput.addEventListener('input', () => {
      fdDraft.assistantPosition = assistantPositionInput.value;
    });
    informantsInput.addEventListener('input', () => {
      fdDraft.informants = informantsInput.value;
    });
    descriptionInput.addEventListener('input', () => {
      fdDraft.description = descriptionInput.value;
    });

    renderFdMaterialsRows(panelBody.querySelector('#fdMaterialsList'), materialsPane);
    renderFdAccusedRows(panelBody.querySelector('#fdAccusedList'), accusedPane);
    renderFdArticleRows(panelBody.querySelector('#fdArticlesList'), accusedPane);

    fdSubmitBtn.addEventListener('click', async () => {
      const payload = buildCurrentFederalCase();
      if (!payload) {
        console.error('Акрапович: templates.js не загружен или buildFederalCase недоступен');
        return;
      }

      const submitIcon = fdSubmitBtn.querySelector('.md-icon');
      const submitText = fdSubmitBtn.querySelector('span');
      fdSubmitBtn.disabled = true;

      if (isFdPostThreadPage()) {
        const status = await insertFdCase(payload);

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
          submitIcon.textContent = actionIcon;
          submitText.textContent = actionLabel;
          fdSubmitBtn.disabled = false;
        }, 1500);
      } else {
        chrome.storage.local.set({ [FD_PENDING_STORAGE_KEY]: payload }, () => {
          window.location.href = FD_POST_THREAD_URL;
        });
      }
    });

    const tabs = panelBody.querySelector('#fdTabs');
    const tabButtons = tabs.querySelectorAll('.md-segmented-option');

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tab;
        if (nextTab === activeFederalCaseTab) return;

        activeFederalCaseTab = nextTab;
        tabs.dataset.selected = nextTab;

        tabButtons.forEach((tabBtn) => {
          const active = tabBtn === btn;
          tabBtn.classList.toggle('is-active', active);
          tabBtn.setAttribute('aria-selected', String(active));
        });

        panes.forEach((pane) => {
          const isMatch = pane.dataset.fdPanel === nextTab;
          pane.hidden = !isMatch;
          if (isMatch) {
            pane.classList.remove('panel-view-enter');
            void pane.offsetWidth;
            pane.classList.add('panel-view-enter');
            requestAnimationFrame(() => updateScrollFade(pane));
          }
        });
      });
    });

    animatePanelBody();
  };

  const renderBureauArchiveMenu = (userName) => {
    isCreatingFederalCase = false;
    activeFederalCaseTab = 'info';
    activeFdSubScreen = null;
    addBtn.hidden = true;
    backBtn.hidden = true;
    titleEl.textContent = `Привет, ${userName}!`;

    panelBody.innerHTML = `
      <button type="button" class="proceedings-tile fbi-create-card" id="createFederalCaseBtn">
        <span class="proceedings-tile-icon" aria-hidden="true">
          <i class="md-icon md-icon--lg">add</i>
        </span>
        <span class="proceedings-tile-label">Создать федеральное дело</span>
      </button>
    `;

    const createFederalCaseBtn = panelBody.querySelector('#createFederalCaseBtn');
    createFederalCaseBtn.addEventListener('click', () => {
      renderCreateFederalCaseMenu();
    });

    animatePanelBody();
  };

  const renderLawsuitsFbiMenu = (userName) => {
    isTransferringFederalCase = false;
    addBtn.hidden = true;
    backBtn.hidden = true;
    titleEl.textContent = `Привет, ${userName}!`;

    panelBody.innerHTML = `
      <button type="button" class="proceedings-tile fbi-create-card" id="transferFederalCaseBtn">
        <span class="proceedings-tile-icon" aria-hidden="true">
          <i class="md-icon md-icon--lg">send</i>
        </span>
        <span class="proceedings-tile-label">Передать федеральное дело</span>
      </button>
    `;

    panelBody.querySelector('#transferFederalCaseBtn').addEventListener('click', () => {
      renderTransferFederalCaseForm();
    });

    animatePanelBody();
  };

  const renderTransferFederalCaseForm = () => {
    isTransferringFederalCase = true;
    addBtn.hidden = true;
    backBtn.hidden = false;
    titleEl.textContent = 'Передача федерального дела';

    const isPostThread = isTransferFdPostThreadPage();
    const actionIcon = isPostThread ? 'content_paste_go' : 'send';
    const actionLabel = isPostThread ? 'Вставить текст' : 'Передать';

    panelBody.innerHTML = `
      <form class="akra-form" id="transferFdForm" autocomplete="off">
        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="transferLawsuitNumber"
            placeholder=" "
            value="${escapeAttr(transferFdDraft.lawsuitNumber)}"
          >
          <label class="md-field-label" for="transferLawsuitNumber">Номер искового заявления</label>
        </div>

        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="transferCaseUrl"
            placeholder=" "
            value="${escapeAttr(transferFdDraft.caseUrl)}"
          >
          <label class="md-field-label" for="transferCaseUrl">Ссылка</label>
        </div>

        <div class="md-field md-field--floating">
          <input
            type="text"
            class="md-input"
            id="transferAdditionalInfo"
            placeholder=" "
            value="${escapeAttr(transferFdDraft.additionalInfo)}"
          >
          <label class="md-field-label" for="transferAdditionalInfo">Дополнительная информация</label>
        </div>

        <button type="submit" class="md-btn md-btn--filled md-btn--block akra-submit-btn" id="transferSubmitBtn">
          <i class="md-icon md-icon--xs" aria-hidden="true">${actionIcon}</i>
          <span>${actionLabel}</span>
        </button>
      </form>
    `;

    const form = panelBody.querySelector('#transferFdForm');
    const numInput = form.querySelector('#transferLawsuitNumber');
    const urlInput = form.querySelector('#transferCaseUrl');
    const extraInput = form.querySelector('#transferAdditionalInfo');
    const urlField = urlInput.closest('.md-field');
    const submitBtn = form.querySelector('#transferSubmitBtn');

    numInput.addEventListener('input', () => {
      transferFdDraft.lawsuitNumber = numInput.value;
    });
    urlInput.addEventListener('input', () => {
      transferFdDraft.caseUrl = urlInput.value;
      urlField.classList.remove('is-invalid');
    });
    extraInput.addEventListener('input', () => {
      transferFdDraft.additionalInfo = extraInput.value;
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const normalizedUrl = normalizeArizonaThreadUrl(urlInput.value);
      if (!normalizedUrl) {
        urlField.classList.add('is-invalid');
        urlInput.focus();
        return;
      }

      const templates = globalThis.AkrapovichTemplates;
      if (!templates?.buildTransferFederalCase) {
        console.error('Акрапович: templates.js не загружен или buildTransferFederalCase недоступен');
        return;
      }

      const payload = templates.buildTransferFederalCase({
        lawsuitNumber: numInput.value,
        caseUrl: normalizedUrl,
        additionalInfo: extraInput.value,
        agentName: savedUserNickName || savedUserName,
        agentPosition: savedUserPosition,
        contactType: savedUserContactType,
        contactValue: savedUserContactValue,
        signature: savedUserSignature
      });

      const submitIcon = submitBtn.querySelector('.md-icon');
      const submitText = submitBtn.querySelector('span');
      submitBtn.disabled = true;

      if (isTransferFdPostThreadPage()) {
        const status = await insertFdCase(payload);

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
          submitIcon.textContent = actionIcon;
          submitText.textContent = actionLabel;
          submitBtn.disabled = false;
        }, 1500);
      } else {
        chrome.storage.local.set({ [TRANSFER_FD_PENDING_STORAGE_KEY]: payload }, () => {
          window.location.href = TRANSFER_FD_POST_THREAD_URL;
        });
      }
    });

    animatePanelBody();
  };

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
    bindScrollFade(picker);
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
        requestAnimationFrame(() => updateScrollFade(picker));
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
    addBtn.title = 'Добавить пункт';
    addBtn.setAttribute('aria-label', 'Добавить пункт');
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
    bindScrollFade(list);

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
      updateScrollFade(list);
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
    if (isCreatingFederalCase && activeFdSubScreen) {
      activeFdSubScreen = null;
      renderCreateFederalCaseMenu();
    } else if (isCreatingFederalCase) {
      renderBureauArchiveMenu(savedUserName);
    } else if (isTransferringFederalCase) {
      renderLawsuitsFbiMenu(savedUserName);
    } else if (selectedOrgSphere) {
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
    const isFbi = savedUserOrganization === 'fbi';
    const isBureauArchiveSection = window.location.pathname.includes('/forums/1532');
    const isLawsuitsSection = window.location.pathname.includes('/forums/3395');
    const isJudgeLawsuitThread =
      window.location.pathname.includes('/threads/') &&
      Boolean(document.querySelector('[name^="gazar_judge_"]'));

    if (isFbi) {
      activeLawsuitAction = null;
      activeProceedingAction = null;
      activeVerdictAction = null;
      activeRulingPickerIndex = null;
      isSelectingOrganization = false;
      selectedOrgSphere = null;
      draftDescriptiveType = 'civil';
      draftEstablishedText = '';
      draftRulingItems = ['', '', ''];

      if (isBureauArchiveSection) {
        isTransferringFederalCase = false;
        if (isCreatingFederalCase) {
          if (activeFdSubScreen?.type === 'timecodes') {
            renderFdTimecodesScreen(activeFdSubScreen.materialIndex);
          } else if (activeFdSubScreen?.type === 'article_picker') {
            renderFdArticlePicker(activeFdSubScreen.rowIndex);
          } else {
            renderCreateFederalCaseMenu();
          }
        } else {
          renderBureauArchiveMenu(userName);
        }
        return;
      }

      if (isLawsuitsSection) {
        isCreatingFederalCase = false;
        activeFederalCaseTab = 'info';
        activeFdSubScreen = null;
        if (isTransferringFederalCase) {
          renderTransferFederalCaseForm();
        } else {
          renderLawsuitsFbiMenu(userName);
        }
        return;
      }

      isCreatingFederalCase = false;
      isTransferringFederalCase = false;
      activeFederalCaseTab = 'info';
      activeFdSubScreen = null;
      addBtn.hidden = true;
      backBtn.hidden = true;
      titleEl.textContent = `Привет, ${userName}!`;
      panelBody.innerHTML = `
        <div class="panel-empty-state">
          Откройте раздел «Архив Бюро» или «Судебные иски».
        </div>
      `;
      return;
    }

    isCreatingFederalCase = false;
    isTransferringFederalCase = false;
    activeFederalCaseTab = 'info';
    activeFdSubScreen = null;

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
      requestAnimationFrame(() => updateScrollFade(panelBody));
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
        FD_PENDING_STORAGE_KEY,
        TRANSFER_FD_PENDING_STORAGE_KEY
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

    // Автоматическая подстановка ФД после редиректа с /forums/1532 на /forums/1532/post-thread
    const pendingFd = result[FD_PENDING_STORAGE_KEY];
    if (isFdPostThreadPage() && pendingFd?.bbcode) {
      chrome.storage.local.remove(FD_PENDING_STORAGE_KEY);
      waitFor(
        () =>
          document.querySelector('textarea[name="message"]') ||
          document.querySelector('button.fr-command[data-cmd="xfBbCode"]'),
        5000,
        100
      ).then((ready) => {
        if (ready) {
          insertFdCase(pendingFd);
        }
      });
    }

    // Автоматическая подстановка передачи ФД после редиректа с /forums/3395 на /forums/3395/post-thread
    const pendingTransferFd = result[TRANSFER_FD_PENDING_STORAGE_KEY];
    if (isTransferFdPostThreadPage() && pendingTransferFd?.bbcode) {
      chrome.storage.local.remove(TRANSFER_FD_PENDING_STORAGE_KEY);
      waitFor(
        () =>
          document.querySelector('textarea[name="message"]') ||
          document.querySelector('button.fr-command[data-cmd="xfBbCode"]'),
        5000,
        100
      ).then((ready) => {
        if (ready) {
          insertFdCase(pendingTransferFd);
        }
      });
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