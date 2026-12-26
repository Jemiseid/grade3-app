/* =========================================================
   Sidebar Collapse — Grade 3 PWA
   Lets the reader hide the left menu so the study content
   fills the screen. The menu can be shown again anytime.
   State is remembered between visits.
   ========================================================= */
(function () {
  var STORAGE_KEY = 'grade3-sidebar-collapsed';
  var COLLAPSED_CLASS = 'sidebar-collapsed';

  function injectStyle() {
    if (document.getElementById('sidebarCollapseStyle')) return;
    var style = document.createElement('style');
    style.id = 'sidebarCollapseStyle';
    style.textContent = [
      '.main-wrapper { transition: margin-left 0.25s ease; }',
      '.sidebar-collapse-btn { display: none; }',
      '@media (min-width: 961px) {',
      '  .sidebar-collapse-btn { display: inline-flex; }',
      '  .' + COLLAPSED_CLASS + ' .sidebar { transform: translateX(-100%); }',
      '  .' + COLLAPSED_CLASS + ' .main-wrapper { margin-left: 0; }',
      '  .' + COLLAPSED_CLASS + ' .mobile-menu-btn { display: inline-flex; }',
      '  .' + COLLAPSED_CLASS + ' .sidebar-backdrop { display: none !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function isCollapsed() {
    return document.body.classList.contains(COLLAPSED_CLASS);
  }

  function applyState(collapsed, save) {
    document.body.classList.toggle(COLLAPSED_CLASS, collapsed);
    var collapseBtn = document.getElementById('sidebarCollapseBtn');
    var menuBtn = document.getElementById('mobileMenuBtn');
    if (collapseBtn) collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    if (collapsed) {
      var sidebar = document.getElementById('sidebar');
      var backdrop = document.getElementById('sidebarBackdrop');
      if (sidebar) sidebar.classList.remove('open');
      if (backdrop) backdrop.classList.add('hidden');
    }
    if (save) {
      try {
        window.localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
      } catch (e) {}
    }
  }

  function init() {
    injectStyle();

    var sidebar = document.getElementById('sidebar');
    var header = sidebar ? sidebar.querySelector('.sidebar-header') : null;
    if (!sidebar || !header) return;

    // Collapse button inside the sidebar header (desktop only, shown by CSS)
    var collapseBtn = document.getElementById('sidebarCollapseBtn');
    if (!collapseBtn) {
      collapseBtn = document.createElement('button');
      collapseBtn.id = 'sidebarCollapseBtn';
      collapseBtn.type = 'button';
      collapseBtn.className = 'icon-btn sidebar-collapse-btn';
      collapseBtn.title = 'ማውጫውን ደብቅ (ሙሉ ስክሪን)';
      collapseBtn.setAttribute('aria-label', 'ማውጫውን ደብቅ (ሙሉ ስክሪን)');
      collapseBtn.setAttribute('aria-controls', 'sidebar');
      collapseBtn.textContent = '«';
      var closeBtn = document.getElementById('sidebarCloseBtn');
      if (closeBtn && closeBtn.parentNode === header) {
        header.insertBefore(collapseBtn, closeBtn);
      } else {
        header.appendChild(collapseBtn);
      }
    }
    collapseBtn.addEventListener('click', function () {
      applyState(true, true);
    });

    // On desktop, the toolbar menu button brings the collapsed menu back.
    var menuBtn = document.getElementById('mobileMenuBtn');
    if (menuBtn) {
      menuBtn.addEventListener(
        'click',
        function (event) {
          if (window.innerWidth > 960 && isCollapsed()) {
            event.stopImmediatePropagation();
            event.preventDefault();
            applyState(false, true);
          }
        },
        true
      );
    }

    // Restore the saved state.
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    applyState(saved === '1', false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
