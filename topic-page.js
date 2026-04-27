(() => {
  const data = window.chemistryContent || (typeof chemistryContent !== 'undefined' ? chemistryContent : null);
  if (!data) return;

  const cleanTitle = (title) => title.replace(/^§\s*\d+\.\s*/u, '').trim();
  const findGrade = (gradeId) => data.grades.find((grade) => grade.id === gradeId);
  const findChapter = (grade, chapterId) => grade ? grade.chapters.find((chapter) => chapter.id === chapterId) : null;
  const findTopic = (chapter, topicId) => chapter ? chapter.topics.find((topic) => topic.id === topicId) : null;
  const chapterHref = (gradeId, chapterId) => `chapter.html?grade=${encodeURIComponent(gradeId)}&chapter=${encodeURIComponent(chapterId)}`;

  const buildSynopsis = (topic) => {
    const short = cleanTitle(topic.title);
    const lower = short.toLowerCase();

    if (lower.includes('номенклатура') || lower.includes('изомер')) {
      return [
        { title: 'Негізгі ұғым', text: `${short} кезінде атау мен құрылыс арасындағы байланыс ашылады.` },
        { title: 'Тірек белгі', text: 'Көміртек қаңқасы, орынбасар және функционалдық топ негізгі тірек болады.' },
        { title: 'Талдау', text: 'Формуладан гомологтық қатарды және дұрыс атауды анықтау маңызды.' },
        { title: 'Қорытынды', text: 'Қате атауды түзету арқылы заңдылық бекітіледі.' }
      ];
    }

    if (lower.includes('массасы') || lower.includes('көлемі') || lower.includes('есеп')) {
      return [
        { title: 'Берілгені', text: `${short} есептерінде шамалар мен ізделінді нақты ажыратылады.` },
        { title: 'Теориялық негіз', text: 'Теңдеу, формула және қолданылатын заң таңдалады.' },
        { title: 'Шешу жолы', text: 'Есеп сатылап шығарылып, әр қадамның химиялық мағынасы түсіндіріледі.' },
        { title: 'Тексеру', text: 'Жауап өлшем бірлігімен тексеріліп, қисындылығы бағаланады.' }
      ];
    }

    if (lower.includes('қасиет') || lower.includes('реакция')) {
      return [
        { title: 'Негізгі ұғым', text: `${short} тақырыбында құрылым мен қасиет арасындағы байланыс негізгі орын алады.` },
        { title: 'Тірек дәлел', text: 'Функционалдық топ пен байланыс түрі реакция бағытын айқындайды.' },
        { title: 'Реакциялық үлгі', text: 'Негізгі теңдеулер салыстырылып, өнім түзілуі түсіндіріледі.' },
        { title: 'Қорытынды', text: 'Ұқсас заттарды салыстыру арқылы ортақ заңдылық жинақталады.' }
      ];
    }

    return [
      { title: 'Тақырып өзегі', text: `${short} негізгі ұғымды және оның мазмұндық орнын түсіндіруге бағытталады.` },
      { title: 'Құрылымдық тірек', text: 'Формула, белгі немесе жіктелу өлшемі арқылы талданады.' },
      { title: 'Талдау бағыты', text: 'Салыстыру, дәлелдеу және қорытындылау әрекеттері қатар жүреді.' },
      { title: 'Жинақтау', text: 'Соңында оқушы қысқа тұжырым жасайды.' }
    ];
  };

  const buildStepwiseTasks = (topic) => {
    const short = cleanTitle(topic.title);
    const lower = short.toLowerCase();

    if (lower.includes('есеп') || lower.includes('массасы') || lower.includes('көлемі')) {
      return [
        { stage: '1-саты. Анықтау', task: `${short} бойынша берілген шамалар мен ізделіндіні анықта.`, support: 'Қысқаша жазба жаса.' },
        { stage: '2-саты. Құрылысын тану', task: 'Тиісті формуланы не реакция теңдеуін таңда.', support: 'Неге сол формула алынғанын айт.' },
        { stage: '3-саты. Қасиетін негіздеу', task: 'Есептеу ретін түсіндір.', support: 'Моль, масса, көлем байланысын көрсет.' },
        { stage: '4-саты. Дәлелдеу', task: 'Жауапты жұптың жауабымен салыстыр.', support: 'Қате болса, қай қадамнан екенін тап.' },
        { stage: '5-саты. Қорытындылау', task: 'Соңғы жауаптың химиялық мағынасын айт.', support: 'Өлшем бірлігімен қорытындыла.' }
      ];
    }

    if (lower.includes('номенклатура') || lower.includes('изомер')) {
      return [
        { stage: '1-саты. Анықтау', task: `${short} бойынша қосылыстың класын анықта.`, support: 'Гомологтық қатарын ата.' },
        { stage: '2-саты. Құрылысын тану', task: 'Құрылымнан негізгі тізбек пен орынбасарды көрсет.', support: 'Формулада белгіле.' },
        { stage: '3-саты. Қасиетін негіздеу', task: 'Құрылыс неге дәл сол атауға әкелетінін түсіндір.', support: 'Ереже бойынша дәлелде.' },
        { stage: '4-саты. Дәлелдеу', task: 'Екі формуланы салыстырып, дұрыс атауды таңда.', support: 'Қате нұсқаны түзет.' },
        { stage: '5-саты. Қорытындылау', task: 'Атау берудің қысқа алгоритмін құр.', support: '3 тармақпен жаз.' }
      ];
    }

    return [
      { stage: '1-саты. Анықтау', task: `${short} тақырыбының негізгі ұғымын ата.`, support: 'Кілт сөздерді теріп жаз.' },
      { stage: '2-саты. Құрылысын тану', task: 'Формуласы, құрылысы немесе жіктелу белгісін көрсет.', support: 'Сызба не кесте құр.' },
      { stage: '3-саты. Қасиетін негіздеу', task: 'Негізгі қасиет не ерекшелікті түсіндір.', support: 'Бір мысал келтір.' },
      { stage: '4-саты. Дәлелдеу', task: 'Ұқсас ұғыммен салыстырып айырмашылығын дәлелде.', support: 'Кемінде бір дәлел айт.' },
      { stage: '5-саты. Қорытындылау', task: 'Тақырыптың жинақтаушы қорытындысын жаса.', support: 'Бір сөйлеммен түйінде.' }
    ];
  };

  const buildProblemBookTasks = (topic) => {
    const short = cleanTitle(topic.title);
    const lower = short.toLowerCase();

    if (lower.includes('массалық үлес') || lower.includes('құрамы') || lower.includes('формула бойынша есеп')) {
      return {
        intro: 'Бұл тақырыпқа Бекішев, Танабаева жинағындағы масса үлесі мен формула бойынша есептер жақсы сәйкес келеді.',
        items: [
          { task: 'MgO, CO2, Al2O3 және KMnO4 құрамындағы элементтердің массалық үлесін есепте.', source: '8-сынып, §11, №1' },
          { task: 'FeS пен FeS2 құрамындағы темірдің үлесін салыстырып, қай қосылыста темір көп екенін дәлелде.', source: '8-сынып, §11, №2' }
        ]
      };
    }

    if (lower.includes('моль') || lower.includes('зат мөлшері') || lower.includes('авогадро')) {
      return {
        intro: 'Бұл бөлімге зат мөлшері мен молекула санына арналған есептерді қосуға болады.',
        items: [
          { task: '0,2 моль, 2 моль және 5 моль судағы молекула санын есепте.', source: '8-сынып, §18, №5' },
          { task: '5,6 г Fe әрекеттескенде түзілетін Fe2O3 затының мөлшері мен массасын тап.', source: '8-сынып, §18, №9' }
        ]
      };
    }

    if (lower.includes('формула') || lower.includes('изомер') || lower.includes('номенклатура') || lower.includes('молекулалық')) {
      return {
        intro: 'Формула мен құрам байланысын ашатын есептер бұл тақырыпқа тірек бола алады.',
        items: [
          { task: 'Элемент атомдарының қатынасы 1:2 болатын күкірт пен оттек қосылысының формуласын тап.', source: '8-сынып, §10, №4' },
          { task: 'Mr(N2)-ге тең болатын көміртек пен оттек қосылысының формуласын анықта.', source: '8-сынып, §10, №12' }
        ]
      };
    }

    if (lower.includes('оттек') || lower.includes('оксид')) {
      return {
        intro: 'Оттек пен оксидтерге қатысты есептерді осы тақырыптармен бірге беруге болады.',
        items: [
          { task: 'H2O және SiO2 құрамындағы оттектің массалық үлесін есепте.', source: 'II тарау, §21, №5' },
          { task: '12,25 г KClO3 айырылғанда бөлінетін O2 зат мөлшері мен массасын тап.', source: 'II тарау, §22, №10' }
        ]
      };
    }

    if (lower.includes('реакция') || lower.includes('теңдеу') || lower.includes('өнім') || lower.includes('стехиометр')) {
      return {
        intro: 'Реакция теңдеуі мен өнім мөлшерін есептеуге арналған есептерді кірістіруге болады.',
        items: [
          { task: '1 г Si мен 1 г O2 әрекеттескенде неше моль SiO2 түзілетінін және қандай зат артық қалатынын анықта.', source: '8-сынып, §14, №5' },
          { task: '1 г Ca және 1 г Mg бөлек-бөлек 0,5 г O2-пен әрекеттескенде түзілген заттар мен артық қалдықтарды есепте.', source: '8-сынып, §14, №9' }
        ]
      };
    }

    if (lower.includes('көмірсутек') || lower.includes('алкан') || lower.includes('алкен') || lower.includes('алкин') || lower.includes('спирт')) {
      return {
        intro: 'Органикалық тақырыптарға формула мен құрамды анықтау типіндегі есептерді тірек ретінде беруге болады.',
        items: [
          { task: 'Газ күйіндегі заттың салыстырмалы молекулалық массасын пайдаланып формуласын анықтау үлгісін талда.', source: '8-сынып, §10, №12' },
          { task: 'Қосылыс массасы бастапқы күкірт массасынан 2 есе үлкен болса, формуланы қалай табуға болатынын үлгі бойынша көрсет.', source: '8-сынып, §11, №3' }
        ]
      };
    }

    return null;
  };

  const params = new URLSearchParams(window.location.search);
  const gradeId = params.get('grade');
  const chapterId = params.get('chapter');
  const topicId = params.get('topic');
  const grade = findGrade(gradeId);
  const chapter = findChapter(grade, chapterId);
  const topic = findTopic(chapter, topicId);

  if (!grade || !chapter || !topic) return;

  const gradeHref = `${grade.id}.html`;
  const chapterLink = chapterHref(grade.id, chapter.id);
  const synopsis = buildSynopsis(topic);
  const stepwise = buildStepwiseTasks(topic);
  const problemBook = buildProblemBookTasks(topic);

  document.title = `${topic.title} | ${grade.label} | SCA Organic`;
  document.getElementById('backToChapter').href = chapterLink;
  document.getElementById('crumbTopicGradeLink').href = gradeHref;
  document.getElementById('crumbTopicGradeLink').textContent = grade.label;
  document.getElementById('crumbTopicChapterLink').href = chapterLink;
  document.getElementById('crumbTopicChapterLink').textContent = chapter.title;
  document.getElementById('crumbTopicCurrent').textContent = topic.title;
  document.getElementById('pageTopicGradeChip').textContent = `${grade.label} • ${chapter.title}`;
  document.getElementById('pageTopicTitle').textContent = topic.title;
  document.getElementById('pageTopicSummary').textContent = topic.summary;
  document.getElementById('topicMetaText').textContent = `${stepwise.length} саты және ${topic.interactiveTasks.length} интерактив тапсырма.`;
  document.getElementById('topicStepCount').textContent = `${stepwise.length} саты`;
  document.getElementById('topicTaskCount').textContent = `${topic.interactiveTasks.length} тапсырма`;
  document.getElementById('assessmentText').textContent = topic.assessmentFlow;

  document.getElementById('synopsisGrid').innerHTML = synopsis.map((item) => `
    <article class="synopsis-card">
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    </article>
  `).join('');

  document.getElementById('lessonFlowList').innerHTML = topic.lessonFlow.map((step) => `<li>${step}</li>`).join('');
  document.getElementById('stepwiseGrid').innerHTML = stepwise.map((item, index) => `
    <article class="stepwise-card">
      <span class="step-number">${String(index + 1).padStart(2, '0')}</span>
      <h3>${item.stage}</h3>
      <p>${item.task}</p>
      <small>${item.support}</small>
    </article>
  `).join('');
  document.getElementById('interactiveTaskList').innerHTML = topic.interactiveTasks.map((task) => `<li>${task}</li>`).join('');
  document.getElementById('outcomesList').innerHTML = topic.cognitiveOutcomes.map((item) => `<li>${item}</li>`).join('');

  const problemBookCard = document.getElementById('problemBookCard');
  const problemBookIntro = document.getElementById('problemBookIntro');
  const problemBookList = document.getElementById('problemBookList');

  if (problemBook) {
    problemBookCard.hidden = false;
    problemBookIntro.textContent = problemBook.intro;
    problemBookList.innerHTML = problemBook.items.map((item) => `
      <li>
        <strong>${item.task}</strong>
        <span>${item.source}</span>
      </li>
    `).join('');
  }
})();
