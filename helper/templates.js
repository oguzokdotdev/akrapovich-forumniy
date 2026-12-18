(() => {
  const buildTakeLawsuit = ({
    lawsuitNumber = '',
    date = '',
    responseHours = 24,
    userNickName = '',
    userSignature = ''
  }) => {
    const nick = userNickName || 'Nick_Name';
    const signature = userSignature || '';

    return `[CENTER][FONT=courier new][IMG width="274px"]https://i.imgur.com/y77Cwct.png[/IMG]
[IMG]https://i.imgur.com/03s50C0.png[/IMG][/FONT][/CENTER]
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

  globalThis.AkrapovichTemplates = {
    buildTakeLawsuit
  };
})();