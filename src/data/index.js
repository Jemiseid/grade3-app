/* =========================================================
   Modular Data Registry — Grade 3 Study Portal (Saad Hasan Ibrahim)
   Works both on file:// (no server) AND as an HTTP PWA!
   ========================================================= */
(function () {
  const CUSTOM_CHAPTERS_KEY = 'g3_saad_custom_chapters_v1';
  const S = window.G3_SUBJECTS || {};

  const BASE_SUBJECTS = [
    S.maths,
    S.english,
    S.amharic,
    S.es,
    S.moral,
    S.pva,
    S.hpe,
    S['spoken-english'],
    S.ict,
    S.arabic
  ].filter(Boolean);

  function loadCustomChapters() {
    try {
      const raw = localStorage.getItem(CUSTOM_CHAPTERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomChapters(list) {
    localStorage.setItem(CUSTOM_CHAPTERS_KEY, JSON.stringify(list));
  }

  function getAllSubjects() {
    const custom = loadCustomChapters();
    const cloned = BASE_SUBJECTS.map((subj) => ({
      ...subj,
      chapters: [...subj.chapters]
    }));

    custom.forEach((item) => {
      const targetId = item.subjectId || 'custom';
      let subj = cloned.find((s) => s.id === targetId);
      if (!subj) {
        subj = {
          id: targetId,
          title: item.subjectTitle || 'የተጨመሩ ትምህርቶች',
          englishTitle: item.subjectEnglishTitle || 'Custom Subject',
          icon: item.subjectIcon || '📘',
          pageCount: item.pageCount || '—',
          sourceLabel: 'በተጠቃሚ የተጨመረ',
          totalPlannedChapters: 0,
          chapters: []
        };
        cloned.push(subj);
      }
      const ch = item.chapter || item;
      if (ch && ch.id && !subj.chapters.some((c) => c.id === ch.id)) {
        subj.chapters.push(ch);
      }
    });

    return cloned;
  }

  window.G3_REGISTRY = {
    CUSTOM_CHAPTERS_KEY,
    loadCustomChapters,
    saveCustomChapters,
    getAllSubjects
  };
})();
