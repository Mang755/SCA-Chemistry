(() => {
  const data = window.chemistryContent || (typeof chemistryContent !== 'undefined' ? chemistryContent : null);
  if (!data) return;

  const findGrade = (gradeId) => data.grades.find((grade) => grade.id === gradeId);
  const countTopicsLocal = (grade) => grade.chapters.reduce((sum, chapter) => sum + chapter.topics.length, 0);
  const getOverview = (grade) => {
    const map = {
      'grade-9': 'VIII-XII тараулар: бейметалдар, адам ағзасындағы элементтер, органикалық химияға кіріспе, көмірсутектер және оттекті органикалық қосылыстар.',
      'grade-10': 'I-XV тараулар: атом құрылысы, периодтылық, байланыс, стехиометрия, кинетика, тепе-теңдік және органикалық химия бөлімдері.',
      'grade-11': 'IX-XIV тараулар: азот және күкірт, қышқыл-негіз ерітінділері, металдар, ауыспалы металдар, жаңа материалдар және жасыл химия.'
    };
    return map[grade.id] || grade.description;
  };
  const chapterHref = (gradeId, chapterId) => `chapter.html?grade=${encodeURIComponent(gradeId)}&chapter=${encodeURIComponent(chapterId)}`;

  const gradeId = document.body.dataset.gradeId;
  const grade = findGrade(gradeId);
  const chapterGrid = document.getElementById('chapterGrid');
  const fallback = document.getElementById('gradeFallback');

  if (!grade || !chapterGrid) {
    if (fallback) fallback.hidden = false;
    return;
  }

  const titleNode = document.getElementById('pageGradeTitle');
  const descriptionNode = document.getElementById('pageGradeDescription');
  const chapterCountNode = document.getElementById('pageChapterCount');
  const topicCountNode = document.getElementById('pageTopicCount');
  const routeTitleNode = document.getElementById('routeSectionTitle');

  document.title = `${grade.label} | SCA Organic`;
  if (titleNode) titleNode.textContent = grade.label;
  if (descriptionNode) descriptionNode.textContent = getOverview(grade);
  if (chapterCountNode) chapterCountNode.textContent = grade.chapters.length;
  if (topicCountNode) topicCountNode.textContent = countTopicsLocal(grade);
  if (routeTitleNode) routeTitleNode.textContent = `${grade.label} тараулары`;

  chapterGrid.innerHTML = grade.chapters.map((chapter, index) => `
    <a class="route-card" href="${chapterHref(grade.id, chapter.id)}">
      <div class="route-card-top">
        <span class="route-card-index">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <strong>${chapter.title}</strong>
          <p>${chapter.note}</p>
        </div>
      </div>
      <div class="route-card-meta">
        <span>${chapter.topics.length} тақырып</span>
        <span>${grade.label}</span>
      </div>
      <span class="route-card-action">Тақырыптарға өту</span>
    </a>
  `).join('');
})();

