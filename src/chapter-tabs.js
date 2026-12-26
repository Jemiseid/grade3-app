/* =========================================================
   Chapter Tabs — Grade 3 PWA
   Shows ONLY notes OR ONLY the exam in a chapter.
   Tapping "ሙሉ ኖት" shows the notes. Tapping "ሙሉ ፈተና"
   shows the exam. They never show together.
   ========================================================= */
(function () {
  function injectPrintStyle() {
    if (document.getElementById('chapterTabsPrintStyle')) return;
    const style = document.createElement('style');
    style.id = 'chapterTabsPrintStyle';
    style.textContent = '@media print { #studyNotesPanel, #examPanel { display: block !important; } }';
    document.head.appendChild(style);
  }

  function showTab(which, doScroll) {
    const notesPanel = document.getElementById('studyNotesPanel');
    const examPanel = document.getElementById('examPanel');
    const notesBtn = document.getElementById('jumpNotesBtn');
    const examBtn = document.getElementById('jumpExamBtn');
    if (!notesPanel || !examPanel || !notesBtn || !examBtn) return;

    const isExam = which === 'exam';
    notesPanel.style.display = isExam ? 'none' : '';
    examPanel.style.display = isExam ? '' : 'none';

    notesBtn.className = isExam ? 'btn btn-secondary' : 'btn btn-primary';
    examBtn.className = isExam ? 'btn btn-primary' : 'btn btn-secondary';
    notesBtn.setAttribute('aria-pressed', isExam ? 'false' : 'true');
    examBtn.setAttribute('aria-pressed', isExam ? 'true' : 'false');

    if (doScroll) {
      const target = isExam ? examPanel : notesPanel;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }

  function initChapterTabs() {
    const notesPanel = document.getElementById('studyNotesPanel');
    const examPanel = document.getElementById('examPanel');
    const notesBtn = document.getElementById('jumpNotesBtn');
    const examBtn = document.getElementById('jumpExamBtn');
    if (!notesPanel || !examPanel || !notesBtn || !examBtn) return;
    if (notesPanel.dataset.chapterTabsReady === '1') return;
    notesPanel.dataset.chapterTabsReady = '1';

    injectPrintStyle();

    notesBtn.addEventListener('click', () => showTab('notes', true));
    examBtn.addEventListener('click', () => showTab('exam', true));

    // Start with the notes tab only; the exam stays hidden until tapped.
    showTab('notes', false);
  }

  function start() {
    const main = document.getElementById('mainContent');
    if (!main) return;

    initChapterTabs();
    const observer = new MutationObserver(() => initChapterTabs());
    observer.observe(main, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
