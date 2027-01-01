(() => {
  const modules = (globalThis.AkrapovichModules = globalThis.AkrapovichModules || {});

  const FD_POST_THREAD_URL = 'https://forum.arizona-rp.com/forums/1532/post-thread';
  const FD_PENDING_STORAGE_KEY = 'pendingFdPost';
  const TRANSFER_FD_POST_THREAD_URL = 'https://forum.arizona-rp.com/forums/3395/post-thread';
  const TRANSFER_FD_PENDING_STORAGE_KEY = 'pendingTransferFdPost';

  const isFdPostThreadPage = () => /\/forums\/1532\/post-thread\/?$/i.test(window.location.pathname);
  const isTransferFdPostThreadPage = () => /\/forums\/3395\/post-thread\/?$/i.test(window.location.pathname);

  const getCleanThreadTitle = () => {
    const h1 = document.querySelector('h1.p-title-value');
    if (!h1) return document.title;

    const clone = h1.cloneNode(true);
    clone.querySelectorAll('.label, .labelLink').forEach((el) => el.remove());
    return clone.textContent.trim();
  };

  const extractFdNumber = () => {
    const title = getCleanThreadTitle();
    const match = title.match(/№\s*([0-9A-Za-zА-Яа-я_-]+)/);
    return match ? match[1] : '';
  };

  const isOwnFederalCaseThread = () => {
    const html = document.documentElement;
    const isFdThread =
      html.dataset.template === 'thread_view' &&
      html.dataset.containerKey === 'node-1532' &&
      /^\/threads\//i.test(window.location.pathname);
    if (!isFdThread) return false;

    const isPinnedGuide = /руководство\s+по\s+федеральным\s+делам/i.test(getCleanThreadTitle());
    if (isPinnedGuide) return false;

    const firstPost = document.querySelector('.message--post');
    const canEditFirstPost = Boolean(
      firstPost?.querySelector('a.actionBar-action--edit[href*="/posts/"][href$="/edit"]')
    );
    const canEditThread = Boolean(
      document.querySelector('a.menu-linkRow[href*="/threads/"][href$="/edit"]')
    );

    return canEditFirstPost && canEditThread;
  };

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

  // Локальное состояние модуля ФБР
  let isCreatingFederalCase = false;
  let activeFederalCaseTab = 'info';
  let activeFdSubScreen = null;
  let fdDraft = createEmptyFdDraft();
  let isTransferringFederalCase = false;
  let transferFdDraft = { lawsuitNumber: '', caseUrl: '', additionalInfo: '' };

  const reset = () => {
    isCreatingFederalCase = false;
    activeFederalCaseTab = 'info';
    activeFdSubScreen = null;
    fdDraft = createEmptyFdDraft();
    isTransferringFederalCase = false;
    transferFdDraft = { lawsuitNumber: '', caseUrl: '', additionalInfo: '' };
  };

  const buildCurrentFederalCase = (ctx) => {
    const templates = globalThis.AkrapovichTemplates;
    if (!templates?.buildFederalCase) return null;

    return templates.buildFederalCase({
      agentName: ctx.user.nickName || ctx.user.name,
      agentPosition: ctx.user.position,
      assistantName: fdDraft.assistantName,
      assistantPosition: fdDraft.assistantPosition,
      informants: fdDraft.informants,
      description: fdDraft.description,
      materials: fdDraft.materials,
      accused: fdDraft.accused,
      articles: fdDraft.articles,
      signature: ctx.user.signature,
      shortTitle: fdDraft.shortTitle || ''
    });
  };

  const renderFdTimecodesScreen = (ctx, materialIndex, scrollToBottom = false) => {
    const material = fdDraft.materials[materialIndex];
    if (!material) {
      activeFdSubScreen = null;
      renderCreateFederalCaseMenu(ctx);
      return;
    }

    if (!Array.isArray(material.timecodes) || material.timecodes.length === 0) {
      material.timecodes = [{ time: '', text: '' }];
    }

    const { escapeAttr } = ctx.utils;
    isCreatingFederalCase = true;
    activeFdSubScreen = { type: 'timecodes', materialIndex };
    ctx.backBtn.hidden = false;
    ctx.addBtn.hidden = false;
    ctx.addBtn.title = 'Добавить таймкод';
    ctx.addBtn.setAttribute('aria-label', 'Добавить таймкод');
    ctx.titleEl.textContent = `Таймкоды — видео №${materialIndex + 1}`;

    ctx.panelBody.innerHTML = `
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

    const list = ctx.panelBody.querySelector('#fdTimecodeList');
    ctx.bindScrollFade(list);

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
        renderFdTimecodesScreen(ctx, materialIndex);
      });
    });

    if (scrollToBottom) {
      list.scrollTop = list.scrollHeight;
      ctx.updateScrollFade(list);
    } else {
      ctx.animatePanelBody();
    }
  };

  const renderFdArticlePicker = (ctx, rowIndex) => {
    const currentValue = String(fdDraft.articles[rowIndex] || '').trim();
    const { escapeAttr } = ctx.utils;
    isCreatingFederalCase = true;
    activeFdSubScreen = { type: 'article_picker', rowIndex };
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = `Статья №${rowIndex + 1}`;

    ctx.panelBody.innerHTML = `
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

    const picker = ctx.panelBody.querySelector('#fdArticlePicker');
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
        const cat = fdArticleCategories.find((c) => c.id === itemBtn.dataset.catId);
        const articleItem = cat?.items[Number(itemBtn.dataset.itemIndex)];
        if (!articleItem) return;

        fdDraft.articles[rowIndex] = articleItem.value;
        activeFdSubScreen = null;
        activeFederalCaseTab = 'accused';
        renderCreateFederalCaseMenu(ctx);
      });
    });

    ctx.animatePanelBody();
  };

  const renderFdMaterialsRows = (ctx, container, scrollPane) => {
    const { escapeAttr } = ctx.utils;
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
        renderFdTimecodesScreen(ctx, idx);
      });
    });

    const addMaterialBtn = container.querySelector('[data-material-add]');
    if (addMaterialBtn) {
      addMaterialBtn.addEventListener('click', () => {
        fdDraft.materials.push({ url: '', timecodes: [{ time: '', text: '' }] });
        renderFdMaterialsRows(ctx, container, scrollPane);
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
        renderFdMaterialsRows(ctx, container, scrollPane);
      });
    });

    requestAnimationFrame(() => ctx.updateScrollFade(scrollPane));
  };

  const renderFdAccusedRows = (ctx, container, scrollPane) => {
    const { escapeAttr } = ctx.utils;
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
        renderFdAccusedRows(ctx, container, scrollPane);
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
        renderFdAccusedRows(ctx, container, scrollPane);
      });
    });

    requestAnimationFrame(() => ctx.updateScrollFade(scrollPane));
  };

  const renderFdArticleRows = (ctx, container, scrollPane) => {
    const { escapeAttr } = ctx.utils;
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
        renderFdArticlePicker(ctx, idx);
      });
    });

    const addArticleBtn = container.querySelector('[data-article-add]');
    if (addArticleBtn) {
      addArticleBtn.addEventListener('click', () => {
        fdDraft.articles.push('');
        renderFdArticleRows(ctx, container, scrollPane);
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
        renderFdArticleRows(ctx, container, scrollPane);
      });
    });

    requestAnimationFrame(() => ctx.updateScrollFade(scrollPane));
  };

  const renderCreateFederalCaseMenu = (ctx) => {
    const { escapeAttr } = ctx.utils;
    isCreatingFederalCase = true;
    activeFdSubScreen = null;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Создание федерального дела';

    const isPostThreadPage = isFdPostThreadPage();
    const actionIcon = isPostThreadPage ? 'content_paste_go' : 'add';
    const actionLabel = isPostThreadPage ? 'Вставить в ответ' : 'Создать';

    ctx.panelBody.innerHTML = `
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

    const shortTitleInput = ctx.panelBody.querySelector('#fdShortTitle');
    const assistantNameInput = ctx.panelBody.querySelector('#fdAssistantName');
    const assistantPositionInput = ctx.panelBody.querySelector('#fdAssistantPosition');
    const informantsInput = ctx.panelBody.querySelector('#fdInformants');
    const descriptionInput = ctx.panelBody.querySelector('#fdDescription');
    const fdSubmitBtn = ctx.panelBody.querySelector('#fdSubmitBtn');
    const panes = ctx.panelBody.querySelectorAll('.fd-pane');
    const materialsPane = ctx.panelBody.querySelector('[data-fd-panel="materials"]');
    const accusedPane = ctx.panelBody.querySelector('[data-fd-panel="accused"]');

    panes.forEach(ctx.bindScrollFade);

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

    renderFdMaterialsRows(ctx, ctx.panelBody.querySelector('#fdMaterialsList'), materialsPane);
    renderFdAccusedRows(ctx, ctx.panelBody.querySelector('#fdAccusedList'), accusedPane);
    renderFdArticleRows(ctx, ctx.panelBody.querySelector('#fdArticlesList'), accusedPane);

    fdSubmitBtn.addEventListener('click', async () => {
      const payload = buildCurrentFederalCase(ctx);
      if (!payload) {
        console.error('Акрапович: templates.js не загружен или buildFederalCase недоступен');
        return;
      }

      const submitIcon = fdSubmitBtn.querySelector('.md-icon');
      const submitText = fdSubmitBtn.querySelector('span');
      fdSubmitBtn.disabled = true;

      if (isFdPostThreadPage()) {
        const status = await ctx.editor.insertFdCase(payload);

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

    const tabs = ctx.panelBody.querySelector('#fdTabs');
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
            requestAnimationFrame(() => ctx.updateScrollFade(pane));
          }
        });
      });
    });

    ctx.animatePanelBody();
  };

  const renderBureauArchiveMenu = (ctx) => {
    isCreatingFederalCase = false;
    activeFederalCaseTab = 'info';
    activeFdSubScreen = null;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = true;
    ctx.titleEl.textContent = `Привет, ${ctx.user.name}!`;

    ctx.panelBody.innerHTML = `
      <button type="button" class="proceedings-tile fbi-create-card" id="createFederalCaseBtn">
        <span class="proceedings-tile-icon" aria-hidden="true">
          <i class="md-icon md-icon--lg">add</i>
        </span>
        <span class="proceedings-tile-label">Создать федеральное дело</span>
      </button>
    `;

    ctx.panelBody.querySelector('#createFederalCaseBtn').addEventListener('click', () => {
      renderCreateFederalCaseMenu(ctx);
    });

    ctx.animatePanelBody();
  };

  const renderLawsuitsFbiMenu = (ctx) => {
    isTransferringFederalCase = false;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = true;
    ctx.titleEl.textContent = `Привет, ${ctx.user.name}!`;

    ctx.panelBody.innerHTML = `
      <button type="button" class="proceedings-tile fbi-create-card" id="transferFederalCaseBtn">
        <span class="proceedings-tile-icon" aria-hidden="true">
          <i class="md-icon md-icon--lg">send</i>
        </span>
        <span class="proceedings-tile-label">Передать федеральное дело</span>
      </button>
    `;

    ctx.panelBody.querySelector('#transferFederalCaseBtn').addEventListener('click', () => {
      renderTransferFederalCaseForm(ctx);
    });

    ctx.animatePanelBody();
  };

  const renderTransferFederalCaseForm = (ctx) => {
    const { escapeAttr, normalizeArizonaThreadUrl } = ctx.utils;
    isTransferringFederalCase = true;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = false;
    ctx.titleEl.textContent = 'Передача федерального дела';

    const isPostThread = isTransferFdPostThreadPage();
    const actionIcon = isPostThread ? 'content_paste_go' : 'send';
    const actionLabel = isPostThread ? 'Вставить текст' : 'Передать';

    ctx.panelBody.innerHTML = `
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

    const form = ctx.panelBody.querySelector('#transferFdForm');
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
        agentName: ctx.user.nickName || ctx.user.name,
        agentPosition: ctx.user.position,
        contactType: ctx.user.contactType,
        contactValue: ctx.user.contactValue,
        signature: ctx.user.signature
      });

      const submitIcon = submitBtn.querySelector('.md-icon');
      const submitText = submitBtn.querySelector('span');
      submitBtn.disabled = true;

      if (isTransferFdPostThreadPage()) {
        const status = await ctx.editor.insertFdCase(payload);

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

    ctx.animatePanelBody();
  };

  const renderOwnFederalCaseMenu = (ctx) => {
    isCreatingFederalCase = false;
    isTransferringFederalCase = false;
    activeFederalCaseTab = 'info';
    activeFdSubScreen = null;
    ctx.addBtn.hidden = true;
    ctx.backBtn.hidden = true;

    const fdNumber = extractFdNumber();
    ctx.titleEl.textContent = fdNumber
      ? `Федеральное дело №${fdNumber}`
      : 'Федеральное дело';

    ctx.panelBody.innerHTML = `
      <div class="proceedings-grid">
        <button type="button" class="proceedings-tile" id="fdTransferToCourtBtn">
          <span class="proceedings-tile-icon" aria-hidden="true">
            <i class="md-icon">send</i>
          </span>
          <span class="proceedings-tile-label">Передать в суд</span>
        </button>

        <button type="button" class="proceedings-tile" id="fdChangeStatusBtn">
          <span class="proceedings-tile-icon" aria-hidden="true">
            <i class="md-icon">swap_horiz</i>
          </span>
          <span class="proceedings-tile-label">Изменить статус</span>
        </button>
      </div>
    `;

    ctx.panelBody.querySelector('#fdTransferToCourtBtn').addEventListener('click', () => {
      transferFdDraft.caseUrl = `${window.location.origin}${window.location.pathname}`;
      renderTransferFederalCaseForm(ctx);
    });

    ctx.animatePanelBody();
  };

  modules.fbi = {
    storageKeys: [FD_PENDING_STORAGE_KEY, TRANSFER_FD_PENDING_STORAGE_KEY],

    reset,

    onReady(ctx, result) {
      const pendingFd = result[FD_PENDING_STORAGE_KEY];
      if (isFdPostThreadPage() && pendingFd?.bbcode) {
        chrome.storage.local.remove(FD_PENDING_STORAGE_KEY);
        ctx.utils
          .waitFor(
            () =>
              document.querySelector('textarea[name="message"]') ||
              document.querySelector('button.fr-command[data-cmd="xfBbCode"]'),
            5000,
            100
          )
          .then((ready) => {
            if (ready) ctx.editor.insertFdCase(pendingFd);
          });
      }

      const pendingTransferFd = result[TRANSFER_FD_PENDING_STORAGE_KEY];
      if (isTransferFdPostThreadPage() && pendingTransferFd?.bbcode) {
        chrome.storage.local.remove(TRANSFER_FD_PENDING_STORAGE_KEY);
        ctx.utils
          .waitFor(
            () =>
              document.querySelector('textarea[name="message"]') ||
              document.querySelector('button.fr-command[data-cmd="xfBbCode"]'),
            5000,
            100
          )
          .then((ready) => {
            if (ready) ctx.editor.insertFdCase(pendingTransferFd);
          });
      }
    },

    render(ctx) {
      if (isOwnFederalCaseThread()) {
        if (isTransferringFederalCase) {
          renderTransferFederalCaseForm(ctx);
        } else {
          renderOwnFederalCaseMenu(ctx);
        }
        return;
      }

      const isBureauArchiveSection = window.location.pathname.includes('/forums/1532');
      const isLawsuitsSection = window.location.pathname.includes('/forums/3395');

      if (isBureauArchiveSection) {
        isTransferringFederalCase = false;
        if (isCreatingFederalCase) {
          if (activeFdSubScreen?.type === 'timecodes') {
            renderFdTimecodesScreen(ctx, activeFdSubScreen.materialIndex);
          } else if (activeFdSubScreen?.type === 'article_picker') {
            renderFdArticlePicker(ctx, activeFdSubScreen.rowIndex);
          } else {
            renderCreateFederalCaseMenu(ctx);
          }
        } else {
          renderBureauArchiveMenu(ctx);
        }
        return;
      }

      if (isLawsuitsSection) {
        isCreatingFederalCase = false;
        activeFederalCaseTab = 'info';
        activeFdSubScreen = null;
        if (isTransferringFederalCase) {
          renderTransferFederalCaseForm(ctx);
        } else {
          renderLawsuitsFbiMenu(ctx);
        }
        return;
      }

      isCreatingFederalCase = false;
      isTransferringFederalCase = false;
      activeFederalCaseTab = 'info';
      activeFdSubScreen = null;
      ctx.addBtn.hidden = true;
      ctx.backBtn.hidden = true;
      ctx.titleEl.textContent = `Привет, ${ctx.user.name}!`;
      ctx.panelBody.innerHTML = `
        <div class="panel-empty-state">
          Откройте раздел «Архив Бюро» или «Судебные иски».
        </div>
      `;
    },

    handleBack(ctx) {
      if (isCreatingFederalCase && activeFdSubScreen) {
        activeFdSubScreen = null;
        renderCreateFederalCaseMenu(ctx);
        return true;
      }
      if (isCreatingFederalCase) {
        renderBureauArchiveMenu(ctx);
        return true;
      }
      if (isTransferringFederalCase) {
        if (isOwnFederalCaseThread()) {
          renderOwnFederalCaseMenu(ctx);
        } else {
          renderLawsuitsFbiMenu(ctx);
        }
        return true;
      }
      return false;
    },

    handleAdd(ctx) {
      if (!isCreatingFederalCase || activeFdSubScreen?.type !== 'timecodes') return;
      const material = fdDraft.materials[activeFdSubScreen.materialIndex];
      if (!material) return;
      material.timecodes.push({ time: '', text: '' });
      renderFdTimecodesScreen(ctx, activeFdSubScreen.materialIndex, true);
    }
  };
})();