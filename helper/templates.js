(() => {
  const HEADER = `[CENTER][FONT=courier new][IMG width="274px"]https://i.imgur.com/y77Cwct.png[/IMG]
[IMG]https://i.imgur.com/03s50C0.png[/IMG][/FONT][/CENTER]`;

  const formatRpName = (raw) =>
    String(raw || '')
      .replace(/_/g, ' ')
      .replace(/[.,;]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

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

  globalThis.AkrapovichTemplates = {
    formatRpName,
    buildTakeLawsuit,
    buildRequestExplanation,
    buildScheduleHearing
  };
})();