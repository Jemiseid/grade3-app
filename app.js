/* =========================================================
   ሳዓድ ሐሰን ኢብራሂም — የ3ኛ ክፍል ሙሉ የጥናትና የፈተና PWA መድረክ
   Works 100% offline even when opened via file:// AND as an HTTP PWA.
   Includes Sign Up / Log In / Profile Switcher & Auto Hash Links.
   ========================================================= */
(function () {
  const {
    loadCustomChapters,
    saveCustomChapters,
    getAllSubjects
  } = window.G3_REGISTRY;

  const STORAGE_KEYS = {
    users: 'g3_saad_users_v1',
    activeUser: 'g3_saad_active_user_v1',
    theme: 'g3_saad_theme_v1',
    fontScale: 'g3_saad_font_scale_v1',
    files: 'g3_saad_files_v1'
  };

  const DEFAULT_USERS = [
    {
      id: 'hassen',
      name: 'Hassen',
      role: 'ወላጅ / አስተዳዳሪ',
      avatar: 'H',
      pin: '1234'
    },
    {
      id: 'saad',
      name: 'ሳዓድ ሐሰን ኢብራሂም',
      role: 'ተማሪ (3ኛ ክፍል)',
      avatar: 'ሳ',
      pin: '0000'
    }
  ];

  /* ---------------- App State ---------------- */
  let subjects = getAllSubjects();
  let state = {
    view: 'home', // 'home' | 'subject' | 'chapter' | 'files'
    subjectId: null,
    chapterId: null,
    openAccordions: new Set(['maths']),
    showAnswers: false,
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    fontScale: parseFloat(localStorage.getItem(STORAGE_KEYS.fontScale) || '1'),
    answers: {},
    graded: false,
    deferredInstallPrompt: null,
    authTab: 'login' // 'login' | 'signup'
  };

  /* ---------------- User & Auth Helpers ---------------- */
  function getUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.users);
      const list = raw ? JSON.parse(raw) : [];
      if (!list.length) {
        localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(DEFAULT_USERS));
        return [...DEFAULT_USERS];
      }
      return list;
    } catch {
      return [...DEFAULT_USERS];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }

  function getActiveUser() {
    const id = localStorage.getItem(STORAGE_KEYS.activeUser) || 'hassen';
    const users = getUsers();
    return users.find((u) => u.id === id) || users[0] || DEFAULT_USERS[0];
  }

  function setActiveUser(userId) {
    localStorage.setItem(STORAGE_KEYS.activeUser, userId);
    renderProfileChip();
    renderSidebar();
    renderMain();
  }

  function getProgressKey(userId) {
    return `g3_saad_progress_${userId}_v1`;
  }

  function getUserProgress(userId = getActiveUser().id) {
    try {
      const raw = localStorage.getItem(getProgressKey(userId));
      return raw ? JSON.parse(raw) : { chapters: {}, lastChapter: null };
    } catch {
      return { chapters: {}, lastChapter: null };
    }
  }

  function saveUserProgress(prog, userId = getActiveUser().id) {
    localStorage.setItem(getProgressKey(userId), JSON.stringify(prog));
  }

  function getOverallStats() {
    const prog = getUserProgress();
    let total = 0;
    let mastered = 0;
    subjects.forEach((s) => {
      total += s.chapters.length;
      s.chapters.forEach((c) => {
        if (prog.chapters[c.id]?.mastered) mastered += 1;
      });
    });
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, pct };
  }

  function getSubjectStats(subj) {
    const prog = getUserProgress();
    const total = subj.chapters.length;
    const mastered = subj.chapters.filter((c) => prog.chapters[c.id]?.mastered).length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, pct };
  }

  /* ---------------- Utility Helpers ---------------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function findChapter(chapterId) {
    for (const s of subjects) {
      const ch = s.chapters.find((c) => c.id === chapterId);
      if (ch) return { subject: s, chapter: ch };
    }
    return null;
  }

  function countExamQuestions(exam) {
    if (!exam) return 0;
    return (
      (exam.trueFalse?.length || 0) +
      (exam.mcq?.length || 0) +
      (exam.matching?.items?.length || 0) +
      (exam.fillBlank?.length || 0) +
      (exam.conceptual?.length || 0)
    );
  }

  function normalizeText(s) {
    return String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  /* ---------------- Theme & Font Controls ---------------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (state.theme === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'ቀን';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'ማታ';
    }
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
  }

  function applyFontScale() {
    state.fontScale = Math.max(0.85, Math.min(1.28, Number(state.fontScale.toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
    localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
  }

  function renderProfileChip() {
    const user = getActiveUser();
    document.getElementById('profileAvatar').textContent = user.avatar || user.name.charAt(0) || 'H';
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileRole').textContent = user.role || 'ተማሪ';
  }

  /* ---------------- Auto Hash Routing & Navigation ---------------- */
  function buildHash(view, opts = {}) {
    if (view === 'chapter' && opts.chapterId) return `#chapter/${encodeURIComponent(opts.chapterId)}`;
    if (view === 'subject' && opts.subjectId) return `#subject/${encodeURIComponent(opts.subjectId)}`;
    if (view === 'files') return '#files';
    return '#home';
  }

  function applyHashRoute() {
    const hash = decodeURIComponent((window.location.hash || '#home').replace(/^#/, ''));
    if (hash.startsWith('chapter/')) {
      const chId = hash.slice('chapter/'.length);
      if (findChapter(chId)) return navigate('chapter', { chapterId: chId, skipHash: true });
    } else if (hash.startsWith('subject/')) {
      const sId = hash.slice('subject/'.length);
      if (subjects.some((s) => s.id === sId)) return navigate('subject', { subjectId: sId, skipHash: true });
    } else if (hash === 'files') {
      return navigate('files', { skipHash: true });
    }
    navigate('home', { skipHash: true });
  }

  function navigate(view, opts = {}) {
    state.view = view;
    if (opts.subjectId !== undefined) state.subjectId = opts.subjectId;
    if (opts.chapterId !== undefined) {
      state.chapterId = opts.chapterId;
      const found = findChapter(opts.chapterId);
      if (found) {
        state.subjectId = found.subject.id;
        state.openAccordions.add(found.subject.id);
        const prog = getUserProgress();
        prog.lastChapter = opts.chapterId;
        saveUserProgress(prog);
      }
      state.answers = {};
      state.graded = false;
    }
    if (!opts.skipHash) {
      const targetHash = buildHash(view, opts);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }
    closeMobileSidebar();
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  }

  /* ---------------- Sidebar Render ---------------- */
  function renderSidebar() {
    const stats = getOverallStats();
    document.getElementById('sidebarProgressText').textContent =
      `${stats.mastered} / ${stats.total} ምዕራፎች (${stats.pct}%)`;
    document.getElementById('sidebarProgressFill').style.width = `${stats.pct}%`;
    document.getElementById('sidebarProgressTrack').setAttribute('aria-valuenow', String(stats.pct));

    document.getElementById('navHomeBtn').classList.toggle('active', state.view === 'home');
    document.getElementById('navFilesBtn').classList.toggle('active', state.view === 'files');

    const prog = getUserProgress();
    const container = document.getElementById('subjectAccordion');
    container.innerHTML = subjects
      .map((s) => {
        const st = getSubjectStats(s);
        const isOpen = state.openAccordions.has(s.id);
        const chHtml = s.chapters
          .map((c) => {
            const rec = prog.chapters[c.id];
            const dot = rec?.mastered ? '✅' : rec?.attempted ? '🟡' : '○';
            const isActive = state.view === 'chapter' && state.chapterId === c.id;
            return `
              <a href="#chapter/${escapeHtml(encodeURIComponent(c.id))}" class="chapter-link ${isActive ? 'active' : ''}" data-open-chapter="${escapeHtml(c.id)}" style="text-decoration:none;">
                <span class="chapter-link-title">${escapeHtml(c.title)}</span>
                <span class="chapter-status-dot" aria-label="${rec?.mastered ? 'ተምረዋል' : 'ያልተጠናቀቀ'}">${dot}</span>
              </a>
            `;
          })
          .join('');

        return `
          <div class="accordion-group ${isOpen ? 'open' : ''}" data-acc-id="${escapeHtml(s.id)}">
            <button type="button" class="accordion-trigger" data-toggle-acc="${escapeHtml(s.id)}">
              <span class="accordion-left">
                <span aria-hidden="true">${escapeHtml(s.icon)}</span>
                <span>${escapeHtml(s.title)}</span>
              </span>
              <span style="display:flex;align-items:center;gap:6px;">
                <span class="accordion-count">${st.mastered}/${st.total}</span>
                <span class="accordion-chevron" aria-hidden="true">▸</span>
              </span>
            </button>
            <div class="accordion-panel">${chHtml}</div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-toggle-acc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleAcc;
        if (state.openAccordions.has(id)) state.openAccordions.delete(id);
        else state.openAccordions.add(id);
        renderSidebar();
      });
    });

    container.querySelectorAll('[data-open-chapter]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate('chapter', { chapterId: link.dataset.openChapter });
      });
    });
  }

  /* ---------------- Main View Dispatcher ---------------- */
  function renderMain() {
    const main = document.getElementById('mainContent');
    if (state.view === 'home') renderHomeView(main);
    else if (state.view === 'subject') renderSubjectView(main);
    else if (state.view === 'chapter') renderChapterView(main);
    else if (state.view === 'files') renderFilesView(main);
  }

  /* ---------------- Home Dashboard View ---------------- */
  function renderHomeView(main) {
    const user = getActiveUser();
    const stats = getOverallStats();
    const prog = getUserProgress();
    const lastFound = prog.lastChapter ? findChapter(prog.lastChapter) : null;
    const fallbackCh = subjects[0]?.chapters[0] || null;
    const resumeCh = lastFound?.chapter || fallbackCh;

    const cardsHtml = subjects
      .map((s, idx) => {
        const st = getSubjectStats(s);
        const totalQ = s.chapters.reduce((sum, ch) => sum + countExamQuestions(ch.exam), 0);
        return `
          <article class="subject-card" data-accent="${idx % 6}">
            <div class="subject-card-top">
              <div class="subject-icon-box" aria-hidden="true">${escapeHtml(s.icon)}</div>
              <span class="ready-badge">
                ${st.total}/${s.totalPlannedChapters || st.total} ምዕራፎች ዝግጁ ✓
              </span>
            </div>
            <div>
              <h3 class="subject-card-title">${escapeHtml(s.title)}</h3>
              <p class="subject-card-sub">${escapeHtml(s.sourceLabel || s.englishTitle || '')}</p>
            </div>
            <div class="subject-meta-row">
              <span>ምዕራፎች: ${st.total}</span>
              <span>|</span>
              <span>የተጠና: ${st.mastered}/${st.total}</span>
              <span>|</span>
              <span>📝 ${totalQ} ጥያቄዎች</span>
            </div>
            <div class="subject-card-footer">
              <span style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(s.pageCount || '—')}</span>
              <a href="#subject/${escapeHtml(encodeURIComponent(s.id))}" class="btn btn-primary" style="text-decoration:none;padding:8px 14px;font-size:0.84rem;" data-open-subject="${escapeHtml(s.id)}">
                መጽሐፉን ክፈት →
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    main.innerHTML = `
      <section class="hero-banner">
        <div style="flex:1;min-width:260px;">
          <span class="hero-eyebrow">ሳ &nbsp; ሳዓድ ሐሰን ኢብራሂም</span>
          <h2 class="hero-title">የሳዓድ ሐሰን ኢብራሂም የጥናት ዌብሳይት</h2>
          <div class="hero-subpill">የ3ኛ ክፍል ሙሉ የጥናትና የፈተና መድረክ • ${subjects.length} ትምህርቶች • ${stats.total} ምዕራፎች • ያለ ኢንተርኔት</div>
          <p class="hero-desc">
            ሰላም ${escapeHtml(user.name)} — ያለ ኢንተርኔት በስልክም ሆነ በኮምፒውተር የሚሠራ፤ ወላጅ ልጁን በቀላሉ የሚያስጠናበትና እንደ መጽሐፍ የሚታተም ሙሉ የ${subjects.length} ትምህርቶች (${stats.total} ምዕራፎች) የጥናት መድረክ። እስካሁን <strong>${stats.mastered} / ${stats.total} ምዕራፎች (${stats.pct}%)</strong> ተጠናቀዋል።
          </p>
          <div class="hero-actions">
            ${resumeCh ? `<a href="#chapter/${escapeHtml(encodeURIComponent(resumeCh.id))}" class="btn btn-white" style="text-decoration:none;" id="continueBtn">▶️ ካቆሙበት ይቀጥሉ</a>` : ''}
            <a href="#files" class="btn btn-ghost-white" style="text-decoration:none;" id="heroFilesBtn">📂 የእኔ ፋይሎች (PDF / ፎቶ)</a>
            <button type="button" class="btn btn-ghost-white" id="heroCreateBtn">📝 አዲስ ፈተና ፍጠር</button>
          </div>
        </div>
      </section>

      <div class="section-header-row">
        <h2 class="section-heading">📚 ዋና የ3ኛ ክፍል መማሪያ መጽሐፍት (${subjects.length} መጽሐፍት — ${stats.total} ምዕራፎች)</h2>
      </div>
      <section class="subject-grid">${cardsHtml}</section>
    `;

    if (resumeCh) {
      document.getElementById('continueBtn').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('chapter', { chapterId: resumeCh.id });
      });
    }
    document.getElementById('heroFilesBtn').addEventListener('click', (e) => {
      e.preventDefault();
      navigate('files');
    });
    document.getElementById('heroCreateBtn').addEventListener('click', () => {
      navigate('files');
      setTimeout(() => document.getElementById('creatorCard')?.scrollIntoView({ behavior: 'smooth' }), 60);
    });
    main.querySelectorAll('[data-open-subject]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate('subject', { subjectId: link.dataset.openSubject });
      });
    });
  }

  /* ---------------- Subject Overview View ---------------- */
  function renderSubjectView(main) {
    const subj = subjects.find((s) => s.id === state.subjectId) || subjects[0];
    if (!subj) return navigate('home');
    const prog = getUserProgress();
    const st = getSubjectStats(subj);

    const chaptersHtml = subj.chapters
      .map((ch) => {
        const rec = prog.chapters[ch.id];
        const badge = rec?.mastered
          ? `<span class="mastery-pill mastered">በደንብ ተምረዋል ✓ (${rec.pct}%)</span>`
          : rec?.attempted
            ? `<span class="mastery-pill review">ክለሳ ያስፈልጋል (${rec.pct}%)</span>`
            : `<span class="mastery-pill" style="background:var(--surface-alt);color:var(--text-muted);">አልተጀመረም</span>`;

        return `
          <a href="#chapter/${escapeHtml(encodeURIComponent(ch.id))}" class="chapter-card" style="text-decoration:none;color:inherit;" data-open-ch="${escapeHtml(ch.id)}">
            <div class="chapter-card-top">
              <span class="chapter-num-pill">ምዕራፍ ${escapeHtml(ch.number)}</span>
              ${badge}
            </div>
            <h3 style="margin:0;font-size:1.03rem;">${escapeHtml(ch.title)}</h3>
            <p style="margin:0;font-size:0.84rem;color:var(--text-muted);">${escapeHtml(ch.subtitle || '')}</p>
            <div class="subject-meta-row" style="margin-top:4px;">
              <span>📄 ${escapeHtml(ch.pages || '')}</span>
              <span>📝 ${countExamQuestions(ch.exam)} ጥያቄዎች</span>
            </div>
          </a>
        `;
      })
      .join('');

    main.innerHTML = `
      <div class="breadcrumb">
        <button type="button" id="bcHome">ዋና መነሻ</button>
        <span>/</span>
        <span>${escapeHtml(subj.title)}</span>
      </div>
      <section class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <div style="font-size:2rem;">${escapeHtml(subj.icon)}</div>
            <h2 class="chapter-title">${escapeHtml(subj.title)} — ${escapeHtml(subj.englishTitle || '')}</h2>
            <p class="chapter-subtitle">${escapeHtml(subj.sourceLabel || '')} • ${escapeHtml(subj.pageCount || '')}</p>
          </div>
          <span class="ready-badge">${st.mastered}/${st.total} ተጠናቀዋል (${st.pct}%)</span>
        </div>
      </section>

      <section class="chapter-list-grid">${chaptersHtml}</section>
    `;

    document.getElementById('bcHome').addEventListener('click', () => navigate('home'));
    main.querySelectorAll('[data-open-ch]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate('chapter', { chapterId: el.dataset.openCh });
      });
    });
  }

  /* ---------------- Chapter View (Notes + Interactive Exam) ---------------- */
  function renderChapterView(main) {
    const found = findChapter(state.chapterId);
    if (!found) return navigate('home');
    const { subject, chapter } = found;
    const prog = getUserProgress();
    const rec = prog.chapters[chapter.id];
    const chIdx = subject.chapters.findIndex((c) => c.id === chapter.id);
    const prevCh = chIdx > 0 ? subject.chapters[chIdx - 1] : null;
    const nextCh = chIdx < subject.chapters.length - 1 ? subject.chapters[chIdx + 1] : null;

    const notesHtml = (chapter.sections || [])
      .map((sec) => {
        const calloutsHtml = (sec.callouts || [])
          .map(
            (co) => `
            <div class="callout ${co.type === 'blue' ? 'callout-blue' : 'callout-mint'}">
              <div class="callout-title">${co.type === 'blue' ? '💡' : '✨'} ${escapeHtml(co.title)}</div>
              <div>${escapeHtml(co.text)}</div>
            </div>`
          )
          .join('');

        const qaHtml = (sec.qa || [])
          .map(
            (item) => `
            <div class="qa-card">
              <div class="qa-question">${escapeHtml(item.q)}</div>
              <div class="qa-answer">${escapeHtml(item.a)}</div>
            </div>`
          )
          .join('');

        const biHtml = sec.bilingual
          ? `<div class="bilingual-list">
              ${sec.bilingual
                .map(
                  (b) => `
                  <div class="bilingual-item">
                    <div class="bi-en">${escapeHtml(b.en)}</div>
                    <div class="bi-am">${escapeHtml(b.am)}</div>
                  </div>`
                )
                .join('')}
            </div>`
          : '';

        const bulletsHtml = sec.bullets?.length
          ? `<ul class="note-bullets">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : '';

        return `
          <div class="note-section">
            <h3 class="note-subheading">${escapeHtml(sec.heading)}</h3>
            ${calloutsHtml}
            ${biHtml}
            ${qaHtml}
            ${bulletsHtml}
          </div>`;
      })
      .join('');

    const masteryBadge = rec?.mastered
      ? `<span class="mastery-pill mastered">በደንብ ተምረዋል ✓ (${rec.pct}%)</span>`
      : rec?.attempted
        ? `<span class="mastery-pill review">ድጋሚ ክለሳ ያስፈልጋል (${rec.pct}%)</span>`
        : '';

    main.innerHTML = `
      <div class="breadcrumb">
        <button type="button" id="bcHome">ዋና መነሻ</button>
        <span>/</span>
        <button type="button" id="bcSubject">${escapeHtml(subject.title)}</button>
        <span>/</span>
        <span>ምዕራፍ ${escapeHtml(chapter.number)}</span>
      </div>

      <section class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <span class="chapter-num-pill">${escapeHtml(subject.icon)} ${escapeHtml(subject.title)} • ${escapeHtml(chapter.pages || '')}</span>
            <h2 class="chapter-title">${escapeHtml(chapter.title)}</h2>
            <p class="chapter-subtitle">${escapeHtml(chapter.subtitle || '')}</p>
          </div>
          ${masteryBadge}
        </div>
        <div class="chapter-jump-tabs">
          <button type="button" class="btn btn-primary" id="jumpNotesBtn">📖 ሙሉ ኖት</button>
          <button type="button" class="btn btn-secondary" id="jumpExamBtn">📝 ሙሉ ፈተና (${countExamQuestions(chapter.exam)} ጥያቄዎች)</button>
        </div>
      </section>

      <section class="panel-card" id="studyNotesPanel">
        <h2 class="panel-heading">📖 ሙሉ ጥናታዊ ኖት (ከመነሻ እስከ እውቀት)</h2>
        ${notesHtml}
      </section>

      <section class="panel-card" id="examPanel">
        <h2 class="panel-heading">📝 ሙሉ በይነተገናኝ ፈተና</h2>
        <div id="examContainer"></div>
      </section>

      <div class="chapter-pager">
        ${prevCh ? `<a href="#chapter/${escapeHtml(encodeURIComponent(prevCh.id))}" class="btn btn-secondary" style="text-decoration:none;" id="prevChBtn">← ${escapeHtml(prevCh.title)}</a>` : '<span></span>'}
        ${nextCh ? `<a href="#chapter/${escapeHtml(encodeURIComponent(nextCh.id))}" class="btn btn-primary" style="text-decoration:none;" id="nextChBtn">${escapeHtml(nextCh.title)} →</a>` : '<span></span>'}
      </div>
    `;

    document.getElementById('bcHome').addEventListener('click', () => navigate('home'));
    document.getElementById('bcSubject').addEventListener('click', () => navigate('subject', { subjectId: subject.id }));
    document.getElementById('jumpNotesBtn').addEventListener('click', () =>
      document.getElementById('studyNotesPanel').scrollIntoView({ behavior: 'smooth' })
    );
    document.getElementById('jumpExamBtn').addEventListener('click', () =>
      document.getElementById('examPanel').scrollIntoView({ behavior: 'smooth' })
    );
    if (prevCh) {
      document.getElementById('prevChBtn').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('chapter', { chapterId: prevCh.id });
      });
    }
    if (nextCh) {
      document.getElementById('nextChBtn').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('chapter', { chapterId: nextCh.id });
      });
    }

    renderExam(chapter);
  }

  /* ---------------- Interactive 5-Section Exam Engine ---------------- */
  function gradeExam(exam) {
    const secScores = {
      trueFalse: { correct: 0, total: exam.trueFalse?.length || 0 },
      mcq: { correct: 0, total: exam.mcq?.length || 0 },
      matching: { correct: 0, total: exam.matching?.items?.length || 0 },
      fillBlank: { correct: 0, total: exam.fillBlank?.length || 0 },
      conceptual: { correct: 0, total: exam.conceptual?.length || 0 }
    };

    (exam.trueFalse || []).forEach((q, i) => {
      if (state.answers[`tf_${i}`] === q.answer) secScores.trueFalse.correct += 1;
    });
    (exam.mcq || []).forEach((q, i) => {
      if (state.answers[`mcq_${i}`] === q.answer) secScores.mcq.correct += 1;
    });
    (exam.matching?.items || []).forEach((item, i) => {
      if (state.answers[`match_${i}`] === item.answer) secScores.matching.correct += 1;
    });
    (exam.fillBlank || []).forEach((q, i) => {
      const val = normalizeText(state.answers[`blank_${i}`]);
      const valid = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(normalizeText);
      if (val && valid.includes(val)) secScores.fillBlank.correct += 1;
    });
    (exam.conceptual || []).forEach((q, i) => {
      if (state.answers[`con_${i}`] === q.answer) secScores.conceptual.correct += 1;
    });

    const correct = Object.values(secScores).reduce((s, x) => s + x.correct, 0);
    const total = Object.values(secScores).reduce((s, x) => s + x.total, 0);
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return { secScores, correct, total, pct, mastered: pct >= 75 };
  }

  function renderExam(chapter) {
    const container = document.getElementById('examContainer');
    const exam = chapter.exam;
    if (!exam) {
      container.innerHTML = '<p>ለዚህ ምዕራፍ ፈተና ገና አልተጨመረም።</p>';
      return;
    }

    const showExp = state.graded || state.showAnswers;
    const grade = state.graded ? gradeExam(exam) : null;
    const badge = (secKey) =>
      grade ? `<span class="section-score-badge">${grade.secScores[secKey].correct} / ${grade.secScores[secKey].total}</span>` : '';

    const tfHtml = (exam.trueFalse || [])
      .map((q, i) => {
        const k = `tf_${i}`;
        const chosen = state.answers[k];
        const isOk = chosen === q.answer;
        const cls = state.graded ? (isOk ? 'correct' : 'incorrect') : '';
        return `
          <div class="question-card ${cls}">
            <div class="question-prompt"><span class="q-num">${i + 1}.</span>${escapeHtml(q.q)}</div>
            <div class="tf-options">
              <label class="choice-card ${chosen === true ? 'selected' : ''} ${state.showAnswers && q.answer === true ? 'answer-highlight' : ''}">
                <input type="radio" name="${k}" value="true" ${chosen === true ? 'checked' : ''} data-tf="${i}" />
                <span>እውነት (True)</span>
              </label>
              <label class="choice-card ${chosen === false ? 'selected' : ''} ${state.showAnswers && q.answer === false ? 'answer-highlight' : ''}">
                <input type="radio" name="${k}" value="false" ${chosen === false ? 'checked' : ''} data-tf="${i}" />
                <span>ሐሰት (False)</span>
              </label>
            </div>
            ${showExp ? `<div class="answer-feedback ${state.graded ? (isOk ? 'right' : 'wrong') : ''}"><strong>መልስ፡ ${q.answer ? 'እውነት' : 'ሐሰት'}</strong> — ${escapeHtml(q.explanation || '')}</div>` : ''}
          </div>`;
      })
      .join('');

    const mcqHtml = (exam.mcq || [])
      .map((q, i) => {
        const k = `mcq_${i}`;
        const chosen = state.answers[k];
        const isOk = chosen === q.answer;
        const cls = state.graded ? (isOk ? 'correct' : 'incorrect') : '';
        const opts = q.options
          .map(
            (opt, oi) => `
            <label class="choice-card ${chosen === oi ? 'selected' : ''} ${state.showAnswers && oi === q.answer ? 'answer-highlight' : ''}">
              <input type="radio" name="${k}" value="${oi}" ${chosen === oi ? 'checked' : ''} data-mcq="${i}" />
              <span>${escapeHtml(opt)}</span>
            </label>`
          )
          .join('');
        return `
          <div class="question-card ${cls}">
            <div class="question-prompt"><span class="q-num">${i + 1}.</span>${escapeHtml(q.q)}</div>
            <div class="radio-stack">${opts}</div>
            ${showExp ? `<div class="answer-feedback ${state.graded ? (isOk ? 'right' : 'wrong') : ''}"><strong>ትክክለኛ መልስ፡ ${escapeHtml(q.options[q.answer])}</strong> — ${escapeHtml(q.explanation || '')}</div>` : ''}
          </div>`;
      })
      .join('');

    const matchItems = exam.matching?.items || [];
    const matchChoices = exam.matching?.choices || [];
    const matchRowsHtml = matchItems
      .map((item, i) => {
        const k = `match_${i}`;
        const chosen = state.answers[k] || '';
        const isOk = chosen === item.answer;
        const cls = state.graded ? (isOk ? 'correct' : 'incorrect') : '';
        const opts = matchChoices
          .map((c) => `<option value="${escapeHtml(c.key)}" ${chosen === c.key ? 'selected' : ''}>${escapeHtml(c.key)}</option>`)
          .join('');
        return `
          <div>
            <div class="matching-row ${cls}">
              <span><strong class="q-num">${i + 1}.</strong>${escapeHtml(item.left)}</span>
              <select class="matching-select" data-match="${i}" aria-label="${escapeHtml(item.left)} ምረጥ">
                <option value="">ምረጥ</option>
                ${opts}
              </select>
            </div>
            ${showExp ? `<div class="answer-feedback ${state.graded ? (isOk ? 'right' : 'wrong') : ''}" style="margin:0 0 8px;"><strong>መልስ፡ ${escapeHtml(item.answer)}</strong> — ${escapeHtml(item.explanation || '')}</div>` : ''}
          </div>`;
      })
      .join('');
    const matchBankHtml = matchChoices
      .map(
        (c) => `
        <div class="matching-bank-item">
          <span class="matching-key-label">${escapeHtml(c.key)}.</span>${escapeHtml(c.text)}
        </div>`
      )
      .join('');

    const blankHtml = (exam.fillBlank || [])
      .map((q, i) => {
        const k = `blank_${i}`;
        const val = state.answers[k] || '';
        const valid = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(normalizeText);
        const isOk = normalizeText(val) && valid.includes(normalizeText(val));
        const cls = state.graded ? (isOk ? 'correct' : 'incorrect') : '';
        const shownAns = Array.isArray(q.answer) ? q.answer[0] : q.answer;
        return `
          <div class="question-card ${cls}">
            <div class="question-prompt"><span class="q-num">${i + 1}.</span>${escapeHtml(q.q)}</div>
            <input type="text" class="blank-input" placeholder="መልስዎን እዚህ ይጻፉ..." value="${escapeHtml(val)}" data-blank="${i}" />
            ${showExp ? `<div class="answer-feedback ${state.graded ? (isOk ? 'right' : 'wrong') : ''}"><strong>መልስ፡ ${escapeHtml(shownAns)}</strong> — ${escapeHtml(q.explanation || '')}</div>` : ''}
          </div>`;
      })
      .join('');

    const conHtml = (exam.conceptual || [])
      .map((q, i) => {
        const k = `con_${i}`;
        const chosen = state.answers[k];
        const isOk = chosen === q.answer;
        const cls = state.graded ? (isOk ? 'correct' : 'incorrect') : '';
        const opts = q.options
          .map(
            (opt, oi) => `
            <label class="choice-card ${chosen === oi ? 'selected' : ''} ${state.showAnswers && oi === q.answer ? 'answer-highlight' : ''}">
              <input type="radio" name="${k}" value="${oi}" ${chosen === oi ? 'checked' : ''} data-con="${i}" />
              <span>${escapeHtml(opt)}</span>
            </label>`
          )
          .join('');
        return `
          <div class="question-card ${cls}">
            <div class="question-prompt"><span class="q-num">${i + 1}.</span>${escapeHtml(q.q)}</div>
            <div class="radio-stack">${opts}</div>
            ${showExp ? `<div class="answer-feedback ${state.graded ? (isOk ? 'right' : 'wrong') : ''}"><strong>ትክክለኛ መልስ፡ ${escapeHtml(q.options[q.answer])}</strong> — ${escapeHtml(q.explanation || '')}</div>` : ''}
          </div>`;
      })
      .join('');

    const resultHtml = grade
      ? `
        <div class="result-banner ${grade.mastered ? 'mastered' : 'review'}" id="examResultBanner">
          <div>
            <div style="font-size:1.25rem;font-weight:800;">
              ${grade.mastered ? '🎉 እንኳን ደስ አላችሁ! በደንብ ተምረዋል ✓' : '💡 ጥሩ ሙከራ ነው! ድጋሚ ክለሳ ያስፈልጋል'}
            </div>
            <div style="font-size:0.9rem;margin-top:4px;">
              ጠቅላላ ውጤት፡ <strong>${grade.correct} / ${grade.total} (${grade.pct}%)</strong> — ለመብቃት 75% ወይም ከዚያ በላይ ያስፈልጋል።
            </div>
          </div>
          <button type="button" class="btn btn-secondary" id="resetExamBtn">🔄 እንደገና ሞክር</button>
        </div>`
      : '';

    container.innerHTML = `
      <div class="exam-summary-bar">
        <span><strong>ጠቅላላ ጥያቄዎች፡</strong> ${countExamQuestions(exam)} (${exam.conceptual && exam.conceptual.length ? 5 : 4} ክፍሎች)</span>
        <span style="font-size:0.84rem;color:var(--text-muted);">ሁሉንም ከመለሱ በኋላ «ፈተናውን አርም» የሚለውን ይጫኑ</span>
      </div>

      <div class="exam-section-block">
        <div class="exam-section-title"><span>ክፍል 1፡ እውነት ወይም ሐሰት</span>${badge('trueFalse')}</div>
        ${tfHtml}
      </div>

      <div class="exam-section-block">
        <div class="exam-section-title"><span>ክፍል 2፡ ምርጫ</span>${badge('mcq')}</div>
        ${mcqHtml}
      </div>

      <div class="exam-section-block">
        <div class="exam-section-title"><span>ክፍል 3፡ አዛምድ (ትክክለኛውን ፊደል ምረጥ)</span>${badge('matching')}</div>
        <div class="matching-grid">
          <div>
            <div class="matching-col-title">ዓምድ «ሀ»</div>
            ${matchRowsHtml}
          </div>
          <div>
            <div class="matching-col-title">ዓምድ «ለ» (ምርጫዎች)</div>
            ${matchBankHtml}
          </div>
        </div>
      </div>

      <div class="exam-section-block">
        <div class="exam-section-title"><span>ክፍል 4፡ ክፍት ቦታና አጭር መልስ</span>${badge('fillBlank')}</div>
        ${blankHtml}
      </div>

      ${exam.conceptual && exam.conceptual.length ? `
      <div class="exam-section-block">
        <div class="exam-section-title"><span>ክፍል 5፡ ጽንሰ-ሐሳብ / «ይህ ማለት ምን ማለት ነው?»</span>${badge('conceptual')}</div>
        ${conHtml}
      </div>
      ` : ''}

      <div class="exam-actions-bar">
        <button type="button" class="btn btn-primary" id="submitExamBtn">✅ ፈተናውን አርም እና ውጤት አሳይ</button>
        <button type="button" class="btn btn-secondary" id="clearExamBtn">🗑️ መልሶችን አጽዳ</button>
      </div>
      ${resultHtml}
    `;

    container.querySelectorAll('[data-tf]').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.answers[`tf_${inp.dataset.tf}`] = inp.value === 'true';
        inp.closest('.tf-options').querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
        inp.closest('.choice-card').classList.add('selected');
      });
    });
    container.querySelectorAll('[data-mcq]').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.answers[`mcq_${inp.dataset.mcq}`] = Number(inp.value);
        inp.closest('.radio-stack').querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
        inp.closest('.choice-card').classList.add('selected');
      });
    });
    container.querySelectorAll('[data-con]').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.answers[`con_${inp.dataset.con}`] = Number(inp.value);
        inp.closest('.radio-stack').querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
        inp.closest('.choice-card').classList.add('selected');
      });
    });
    container.querySelectorAll('[data-match]').forEach((sel) => {
      sel.addEventListener('change', () => {
        state.answers[`match_${sel.dataset.match}`] = sel.value;
      });
    });
    container.querySelectorAll('[data-blank]').forEach((inp) => {
      inp.addEventListener('input', () => {
        state.answers[`blank_${inp.dataset.blank}`] = inp.value;
      });
    });

    document.getElementById('submitExamBtn').addEventListener('click', () => {
      state.graded = true;
      const g = gradeExam(exam);
      const prog = getUserProgress();
      prog.chapters[chapter.id] = {
        attempted: true,
        mastered: g.mastered,
        pct: g.pct,
        correct: g.correct,
        total: g.total,
        updatedAt: new Date().toISOString()
      };
      saveUserProgress(prog);
      renderSidebar();
      renderExam(chapter);
      showToast(g.mastered ? `🎉 በጣም ጎበዝ! ${g.pct}% አምጥተዋል!` : `ውጤትዎ ${g.pct}% — ድጋሚ ይሞክሩ`);
      setTimeout(() => document.getElementById('examResultBanner')?.scrollIntoView({ behavior: 'smooth' }), 60);
    });

    document.getElementById('clearExamBtn').addEventListener('click', () => {
      state.answers = {};
      state.graded = false;
      renderExam(chapter);
      showToast('መልሶች ጸድተዋል።');
    });

    const resetBtn = document.getElementById('resetExamBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.answers = {};
        state.graded = false;
        renderExam(chapter);
        document.getElementById('examPanel').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  /* ---------------- My Files & Chapter/Exam Creator ---------------- */
  function loadSavedFiles() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.files) || '[]');
    } catch {
      return [];
    }
  }

  function saveFilesList(list) {
    localStorage.setItem(STORAGE_KEYS.files, JSON.stringify(list));
  }

  function renderFilesView(main) {
    const files = loadSavedFiles();
    const custom = loadCustomChapters();

    const fileRows = files.length
      ? files
          .map(
            (f, i) => `
            <div class="file-item-row">
              <div>
                <strong>${f.type?.includes('pdf') ? '📄' : '🖼️'} ${escapeHtml(f.name)}</strong>
                <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(f.sizeLabel)} • ${escapeHtml(f.note || 'የጥናት ፋይል')}</div>
              </div>
              <button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:0.76rem;" data-del-file="${i}">አጥፋ</button>
            </div>`
          )
          .join('')
      : '<p style="font-size:0.86rem;color:var(--text-muted);">ገና ምንም ፋይል አልተጫነም።</p>';

    const customRows = custom.length
      ? custom
          .map(
            (item, i) => `
            <div class="file-item-row">
              <div>
                <strong>📘 ${escapeHtml(item.chapter?.title || item.title || 'ምዕራፍ')}</strong>
                <div style="font-size:0.75rem;color:var(--text-muted);">ትምህርት፡ ${escapeHtml(item.subjectId || 'custom')}</div>
              </div>
              <button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:0.76rem;" data-del-custom="${i}">አጥፋ</button>
            </div>`
          )
          .join('')
      : '<p style="font-size:0.86rem;color:var(--text-muted);">ገና ምንም የተጨመረ ምዕራፍ የለም።</p>';

    const subjectOpts = subjects
      .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)}</option>`)
      .join('');

    main.innerHTML = `
      <div class="breadcrumb">
        <button type="button" id="bcHomeFiles">ዋና መነሻ</button>
        <span>/</span>
        <span>የእኔ ፋይሎች እና ፈተና መጨመሪያ</span>
      </div>

      <section class="chapter-hero">
        <h2 class="chapter-title">📂 የእኔ ፋይሎች እና ፈተና መጨመሪያ</h2>
        <p class="chapter-subtitle">የPDF/ፎቶ ማስታወሻዎችን ያስቀምጡ፣ አዲስ ምዕራፍ ይጨምሩ፣ ወይም በJSON ፋይል መረጃ ያስገቡ / ምትኬ (Backup) ያውርዱ።</p>
      </section>

      <div class="files-grid">
        <div class="panel-card" style="margin-bottom:0;">
          <h3 class="panel-heading">📄 PDF / ፎቶ ማስታወሻ መጨመሪያ</h3>
          <div class="form-group">
            <label class="form-label" for="fileInput">ፋይል ይምረጡ (PDF / PNG / JPG)</label>
            <input type="file" id="fileInput" class="form-control" accept=".pdf,image/*" />
          </div>
          <div class="form-group">
            <label class="form-label" for="fileNoteInput">አጭር ማስታወሻ (አማራጭ)</label>
            <input type="text" id="fileNoteInput" class="form-control" placeholder="ለምሳሌ፡ የአማርኛ ምዕራፍ 2 ገጾች" />
          </div>
          <button type="button" class="btn btn-primary" id="saveFileBtn">➕ ፋይሉን አስቀምጥ</button>
          <div style="margin-top:14px;">${fileRows}</div>
        </div>

        <div class="panel-card" style="margin-bottom:0;">
          <h3 class="panel-heading">🔄 JSON ማስገቢያ እና ምትኬ (Backup)</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">
            አዲስ የተዘጋጁ ምዕራፎችን በJSON አስገብተው ከነባሩ ጋር ያዋህዱ፣ ወይም የእድገትዎን ሙሉ ምትኬ ያውርዱ።
          </p>
          <div class="form-group">
            <label class="form-label" for="jsonImportInput">JSON ፋይል ያስገቡ</label>
            <input type="file" id="jsonImportInput" class="form-control" accept=".json,application/json" />
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="exportBackupBtn">⬇️ ምትኬ አውርድ (JSON)</button>
          </div>
          <div style="margin-top:16px;">
            <div class="form-label">የተጨመሩ ምዕራፎች (${custom.length})</div>
            ${customRows}
          </div>
        </div>
      </div>

      <div class="panel-card" id="creatorCard" style="margin-top:18px;">
        <h3 class="panel-heading">➕ አዲስ ቀላል ምዕራፍ እና ጥያቄ ፍጠር</h3>
        <div class="files-grid" style="gap:12px;">
          <div class="form-group">
            <label class="form-label" for="newChSubject">ትምህርት</label>
            <select id="newChSubject" class="form-control">${subjectOpts}</select>
          </div>
          <div class="form-group">
            <label class="form-label" for="newChTitle">የምዕራፍ ርዕስ</label>
            <input type="text" id="newChTitle" class="form-control" placeholder="ለምሳሌ፡ ምዕራፍ 2፡ ቀላል ቃላት" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="newChNote">ዋና ጥናታዊ ኖት</label>
          <textarea id="newChNote" class="form-control" rows="3" placeholder="የምዕራፉን ማብራሪያ እዚህ ይጻፉ..."></textarea>
        </div>
        <div class="files-grid" style="gap:12px;">
          <div class="form-group">
            <label class="form-label" for="newChQ">የሙከራ ጥያቄ (እውነት/ሐሰት)</label>
            <input type="text" id="newChQ" class="form-control" placeholder="ለምሳሌ፡ 2 + 2 = 4 ነው።" />
          </div>
          <div class="form-group">
            <label class="form-label" for="newChAns">ትክክለኛ መልስ</label>
            <select id="newChAns" class="form-control">
              <option value="true">እውነት</option>
              <option value="false">ሐሰት</option>
            </select>
          </div>
        </div>
        <button type="button" class="btn btn-primary" id="createCustomChBtn">💾 ምዕራፉን ፍጠርና አስቀምጥ</button>
      </div>
    `;

    document.getElementById('bcHomeFiles').addEventListener('click', () => navigate('home'));

    document.getElementById('saveFileBtn').addEventListener('click', () => {
      const inp = document.getElementById('fileInput');
      const note = document.getElementById('fileNoteInput').value.trim();
      const file = inp.files?.[0];
      if (!file) return showToast('እባክዎ መጀመሪያ ፋይል ይምረጡ።');
      const list = loadSavedFiles();
      list.unshift({
        name: file.name,
        type: file.type,
        sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        note,
        addedAt: new Date().toISOString()
      });
      saveFilesList(list);
      showToast('ፋይሉ በአካባቢያዊ ማከማቻ ተመዝግቧል።');
      renderFilesView(main);
    });

    main.querySelectorAll('[data-del-file]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = loadSavedFiles();
        list.splice(Number(btn.dataset.delFile), 1);
        saveFilesList(list);
        renderFilesView(main);
      });
    });

    main.querySelectorAll('[data-del-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = loadCustomChapters();
        list.splice(Number(btn.dataset.delCustom), 1);
        saveCustomChapters(list);
        subjects = getAllSubjects();
        renderSidebar();
        renderFilesView(main);
        showToast('ምዕራፉ ተሰርዟል።');
      });
    });

    document.getElementById('exportBackupBtn').addEventListener('click', () => {
      const backup = {
        exportedAt: new Date().toISOString(),
        users: getUsers(),
        customChapters: loadCustomChapters(),
        progress: getUserProgress(),
        files: loadSavedFiles()
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `saad-grade3-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('ምትኬ ፋይሉ ወርዷል!');
    });

    document.getElementById('jsonImportInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = loadCustomChapters();
        const incoming = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.customChapters)
            ? parsed.customChapters
            : parsed.chapter
              ? [parsed]
              : [parsed];
        incoming.forEach((item) => {
          if (item && (item.id || item.chapter?.id)) list.push(item);
        });
        saveCustomChapters(list);
        if (parsed.progress?.chapters) {
          const cur = getUserProgress();
          cur.chapters = { ...cur.chapters, ...parsed.progress.chapters };
          saveUserProgress(cur);
        }
        subjects = getAllSubjects();
        renderSidebar();
        renderFilesView(main);
        showToast(`${incoming.length} JSON መረጃዎች በተሳካ ሁኔታ ተጨምረዋል!`);
      } catch {
        showToast('ስህተት፡ የJSON ፋይሉ ትክክል አይደለም።');
      }
    });

    document.getElementById('createCustomChBtn').addEventListener('click', () => {
      const subjectId = document.getElementById('newChSubject').value;
      const title = document.getElementById('newChTitle').value.trim();
      const note = document.getElementById('newChNote').value.trim();
      const qText = document.getElementById('newChQ').value.trim();
      const qAns = document.getElementById('newChAns').value === 'true';
      if (!title) return showToast('እባክዎ የምዕራፍ ርዕስ ያስገቡ።');

      const newCh = {
        id: `custom-${Date.now()}`,
        number: '★',
        title,
        subtitle: 'በተጠቃሚ የተፈጠረ ምዕራፍ',
        pages: 'ብጁ',
        sections: [
          {
            heading: '1.1 ዋና ጥናታዊ ኖት',
            callouts: [{ type: 'mint', title: 'ማስታወሻ', text: note || 'የምዕራፉ ኖት እዚህ ይታያል።' }]
          }
        ],
        exam: {
          trueFalse: qText ? [{ q: qText, answer: qAns, explanation: 'በተጠቃሚ የተጨመረ ጥያቄ።' }] : [],
          mcq: [],
          matching: { items: [], choices: [] },
          fillBlank: [],
          conceptual: []
        }
      };

      const list = loadCustomChapters();
      list.push({ subjectId, chapter: newCh });
      saveCustomChapters(list);
      subjects = getAllSubjects();
      state.openAccordions.add(subjectId);
      renderSidebar();
      showToast('አዲሱ ምዕራፍ ተፈጥሯል!');
      navigate('chapter', { chapterId: newCh.id });
    });
  }

  /* ---------------- Global Search ---------------- */
  function bindSearch() {
    const input = document.getElementById('globalSearchInput');
    const results = document.getElementById('searchResults');

    input.addEventListener('input', () => {
      const q = normalizeText(input.value);
      if (q.length < 2) {
        results.classList.add('hidden');
        results.innerHTML = '';
        return;
      }

      const hits = [];
      subjects.forEach((s) => {
        s.chapters.forEach((c) => {
          const hay = normalizeText(
            `${c.title} ${c.subtitle || ''} ${JSON.stringify(c.sections || [])} ${JSON.stringify(c.exam?.trueFalse || [])}`
          );
          if (hay.includes(q)) hits.push({ subject: s, chapter: c });
        });
      });

      if (!hits.length) {
        results.innerHTML = '<div style="padding:12px 14px;font-size:0.84rem;color:var(--text-muted);">ምንም ውጤት አልተገኘም።</div>';
      } else {
        results.innerHTML = hits
          .slice(0, 10)
          .map(
            (h) => `
            <a href="#chapter/${escapeHtml(encodeURIComponent(h.chapter.id))}" class="search-result-item" style="text-decoration:none;color:inherit;" data-sr-ch="${escapeHtml(h.chapter.id)}">
              <div class="search-result-meta">${escapeHtml(h.subject.icon)} ${escapeHtml(h.subject.title)}</div>
              <div class="search-result-title">${escapeHtml(h.chapter.title)}</div>
              <div class="search-result-snippet">${escapeHtml(h.chapter.subtitle || '')}</div>
            </a>`
          )
          .join('');
        results.querySelectorAll('[data-sr-ch]').forEach((link) => {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            results.classList.add('hidden');
            input.value = '';
            navigate('chapter', { chapterId: link.dataset.srCh });
          });
        });
      }
      results.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) results.classList.add('hidden');
    });
  }

  /* ---------------- Sign Up / Log In / Profile Modal ---------------- */
  function openProfileModal() {
    const modal = document.getElementById('profileModal');
    renderAuthModalBody();
    modal.classList.remove('hidden');
  }

  function renderAuthModalBody() {
    const modal = document.getElementById('profileModal');
    const body = document.getElementById('profileModalBody');
    const users = getUsers();
    const active = getActiveUser();

    const listHtml = users
      .map((u) => {
        const p = getUserProgress(u.id);
        const count = Object.values(p.chapters || {}).filter((x) => x.mastered).length;
        return `
          <div class="profile-list-item ${u.id === active.id ? 'active' : ''}" data-pick-user="${escapeHtml(u.id)}">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="profile-avatar">${escapeHtml(u.avatar || u.name.charAt(0))}</span>
              <div>
                <strong>${escapeHtml(u.name)}</strong>
                <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(u.role || 'ተማሪ')} • ${count} ምዕራፎች</div>
              </div>
            </div>
            ${u.id === active.id ? '<span class="ready-badge">ንቁ</span>' : '<span style="font-size:0.78rem;color:var(--primary);font-weight:700;">ግባ →</span>'}
          </div>`;
      })
      .join('');

    const loginTabHtml = `
      <div class="form-group">
        <label class="form-label">ፈጣን መለያ ይምረጡ (Log In)</label>
        ${listHtml}
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
      <div class="form-group">
        <label class="form-label" for="loginNameInput">ወይም በስም ይግቡ</label>
        <input type="text" id="loginNameInput" class="form-control" placeholder="ለምሳሌ፡ Hassen ወይም ሳዓድ ሐሰን ኢብራሂም" />
      </div>
      <div class="form-group">
        <label class="form-label" for="loginPinInput">የይለፍ ቁጥር / PIN (ካለ)</label>
        <input type="password" id="loginPinInput" class="form-control" placeholder="ነባሪ፡ 1234 ወይም 0000" />
      </div>
      <button type="button" class="btn btn-primary" id="loginSubmitBtn" style="width:100%;">🔓 ግባ (Log In)</button>
    `;

    const signupTabHtml = `
      <div class="form-group">
        <label class="form-label" for="signupNameInput">ሙሉ ስም</label>
        <input type="text" id="signupNameInput" class="form-control" placeholder="ለምሳሌ፡ ሳዓድ ሐሰን ኢብራሂም" />
      </div>
      <div class="form-group">
        <label class="form-label" for="signupRoleInput">ሚና</label>
        <select id="signupRoleInput" class="form-control">
          <option value="ተማሪ (3ኛ ክፍል)">ተማሪ (3ኛ ክፍል)</option>
          <option value="ወላጅ / አስተዳዳሪ">ወላጅ / አስተዳዳሪ</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label" for="signupPinInput">የይለፍ ቁጥር / PIN (አማራጭ)</label>
        <input type="password" id="signupPinInput" class="form-control" placeholder="ለምሳሌ፡ 1234" />
      </div>
      <button type="button" class="btn btn-primary" id="signupSubmitBtn" style="width:100%;">✨ ተመዝግበው ይግቡ (Sign Up)</button>
    `;

    body.innerHTML = `
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${state.authTab === 'login' ? 'active' : ''}" id="tabLoginBtn">🔓 መግቢያ (Log In)</button>
        <button type="button" class="auth-tab ${state.authTab === 'signup' ? 'active' : ''}" id="tabSignupBtn">✨ ምዝገባ (Sign Up)</button>
      </div>
      ${state.authTab === 'login' ? loginTabHtml : signupTabHtml}
    `;

    document.getElementById('tabLoginBtn').addEventListener('click', () => {
      state.authTab = 'login';
      renderAuthModalBody();
    });
    document.getElementById('tabSignupBtn').addEventListener('click', () => {
      state.authTab = 'signup';
      renderAuthModalBody();
    });

    if (state.authTab === 'login') {
      body.querySelectorAll('[data-pick-user]').forEach((el) => {
        el.addEventListener('click', () => {
          setActiveUser(el.dataset.pickUser);
          modal.classList.add('hidden');
          showToast(`እንኳን ደህና መጡ፣ ${getActiveUser().name}!`);
        });
      });

      document.getElementById('loginSubmitBtn').addEventListener('click', () => {
        const name = normalizeText(document.getElementById('loginNameInput').value);
        const pin = document.getElementById('loginPinInput').value.trim();
        if (!name) return showToast('እባክዎ ስም ያስገቡ።');
        const found = users.find((u) => normalizeText(u.name) === name || normalizeText(u.id) === name);
        if (!found) return showToast('መለያው አልተገኘም። እባክዎ ይመዝገቡ።');
        if (found.pin && pin && found.pin !== pin) return showToast('የይለፍ ቁጥር (PIN) ትክክል አይደለም።');
        setActiveUser(found.id);
        modal.classList.add('hidden');
        showToast(`እንኳን ደህና መጡ፣ ${found.name}!`);
      });
    } else {
      document.getElementById('signupSubmitBtn').addEventListener('click', () => {
        const name = document.getElementById('signupNameInput').value.trim();
        const role = document.getElementById('signupRoleInput').value;
        const pin = document.getElementById('signupPinInput').value.trim();
        if (!name) return showToast('እባክዎ ሙሉ ስም ያስገቡ።');
        const newUser = {
          id: `u_${Date.now()}`,
          name,
          role,
          avatar: name.charAt(0).toUpperCase(),
          pin: pin || ''
        };
        saveUsers([...users, newUser]);
        setActiveUser(newUser.id);
        modal.classList.add('hidden');
        showToast(`ምዝገባው ተሳክቷል! እንኳን ደህና መጡ ${name}!`);
      });
    }
  }

  /* ---------------- Init & Global Event Listeners ---------------- */
  function init() {
    applyTheme();
    applyFontScale();
    renderProfileChip();
    renderSidebar();
    bindSearch();

    if (window.location.hash) {
      applyHashRoute();
    } else {
      renderMain();
    }

    window.addEventListener('hashchange', applyHashRoute);

    document.getElementById('navHomeBtn').addEventListener('click', () => navigate('home'));
    document.getElementById('navFilesBtn').addEventListener('click', () => navigate('files'));

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarBackdrop').classList.remove('hidden');
    });
    document.getElementById('sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
    });

    document.getElementById('toggleAnswersBtn').addEventListener('click', () => {
      state.showAnswers = !state.showAnswers;
      const btn = document.getElementById('toggleAnswersBtn');
      const lbl = document.getElementById('toggleAnswersLabel');
      btn.classList.toggle('active', state.showAnswers);
      lbl.textContent = state.showAnswers ? 'መልሶችን ደብቅ' : 'መልሶችን አሳይ';
      if (state.view === 'chapter') {
        const found = findChapter(state.chapterId);
        if (found) renderExam(found.chapter);
      }
      showToast(state.showAnswers ? 'ሁሉም መልሶች ይታያሉ።' : 'መልሶች ተደብቀዋል።');
    });

    document.getElementById('fontDecBtn').addEventListener('click', () => {
      state.fontScale -= 0.08;
      applyFontScale();
    });
    document.getElementById('fontResetBtn').addEventListener('click', () => {
      state.fontScale = 1;
      applyFontScale();
    });
    document.getElementById('fontIncBtn').addEventListener('click', () => {
      state.fontScale += 0.08;
      applyFontScale();
    });

    document.getElementById('printBtn').addEventListener('click', () => window.print());

    document.getElementById('profileChipBtn').addEventListener('click', openProfileModal);
    document.getElementById('closeProfileModalBtn').addEventListener('click', () =>
      document.getElementById('profileModal').classList.add('hidden')
    );
    document.getElementById('profileModal').addEventListener('click', (e) => {
      if (e.target.id === 'profileModal') e.currentTarget.classList.add('hidden');
    });

    const updateOnline = () => {
      const pill = document.getElementById('onlineStatusPill');
      const txt = document.getElementById('onlineStatusText');
      if (navigator.onLine) {
        pill.classList.remove('offline');
        txt.textContent = 'ከመስመር ውጭ ዝግጁ';
      } else {
        pill.classList.add('offline');
        txt.textContent = 'ያለ ኢንተርኔት እየሠራ ነው';
      }
    };
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    updateOnline();

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      document.getElementById('installPwaBtn').classList.remove('hidden');
    });
    document.getElementById('installPwaBtn').addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      document.getElementById('installPwaBtn').classList.add('hidden');
    });

    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
