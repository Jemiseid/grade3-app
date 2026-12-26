/* =========================================================
   Update Notice — Grade 3 PWA
   Shows a banner when a new version of the app is installed.
   The user taps "ተጫን" to reload and get the new version.
   ========================================================= */
(function () {
  if (!('serviceWorker' in navigator) || window.location.protocol === 'file:') return;

  let banner = null;

  function injectStyle() {
    if (document.getElementById('updateNoticeStyle')) return;
    const style = document.createElement('style');
    style.id = 'updateNoticeStyle';
    style.textContent = [
      '.update-banner {',
      '  position: fixed;',
      '  left: 50%;',
      '  bottom: 24px;',
      '  transform: translateX(-50%);',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '  max-width: calc(100vw - 24px);',
      '  background: var(--primary, #0f6e62);',
      '  color: #fff;',
      '  padding: 10px 12px 10px 18px;',
      '  border-radius: 999px;',
      '  font-size: 0.9rem;',
      '  font-weight: 600;',
      '  box-shadow: var(--shadow-md, 0 6px 20px rgba(15, 35, 30, 0.18));',
      '  z-index: 110;',
      '}',
      '.update-banner.hidden { display: none !important; }',
      '.update-banner-text { white-space: nowrap; }',
      '.update-banner-btn {',
      '  border: 0;',
      '  background: #fff;',
      '  color: var(--primary, #0f6e62);',
      '  font-family: inherit;',
      '  font-size: 0.86rem;',
      '  font-weight: 700;',
      '  padding: 6px 14px;',
      '  border-radius: 999px;',
      '  cursor: pointer;',
      '  white-space: nowrap;',
      '}',
      '.update-banner-close {',
      '  border: 0;',
      '  background: transparent;',
      '  color: #fff;',
      '  font-size: 0.9rem;',
      '  line-height: 1;',
      '  padding: 4px 6px;',
      '  cursor: pointer;',
      '}',
      '@media print { .update-banner { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function ensureBanner() {
    if (banner) return banner;
    injectStyle();

    banner = document.createElement('div');
    banner.id = 'updateBanner';
    banner.className = 'update-banner hidden';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');

    const text = document.createElement('span');
    text.className = 'update-banner-text';
    text.textContent = 'አዲስ እትም አለ።';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'update-banner-btn';
    btn.textContent = 'ተጫን';
    btn.addEventListener('click', () => {
      btn.disabled = true;
      btn.textContent = 'እየተጫነ...';
      window.location.reload();
    });

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'update-banner-close';
    close.setAttribute('aria-label', 'ዝጋ');
    close.textContent = '✕';
    close.addEventListener('click', () => {
      banner.classList.add('hidden');
    });

    banner.appendChild(text);
    banner.appendChild(btn);
    banner.appendChild(close);
    document.body.appendChild(banner);
    return banner;
  }

  function showUpdateBanner() {
    ensureBanner().classList.remove('hidden');
  }

  window.addEventListener('load', async () => {
    let reg;
    try {
      reg = await navigator.serviceWorker.register('./sw.js');
    } catch (e) {
      return;
    }

    const trackWorker = (worker) => {
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          showUpdateBanner();
        }
      });
    };

    if (reg.waiting) showUpdateBanner();
    if (reg.installing) trackWorker(reg.installing);

    reg.addEventListener('updatefound', () => {
      if (reg.installing) trackWorker(reg.installing);
    });

    const checkForUpdate = () => {
      reg.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigator.onLine) checkForUpdate();
    });
    window.addEventListener('online', checkForUpdate);
    setInterval(() => {
      if (navigator.onLine) checkForUpdate();
    }, 60 * 60 * 1000);
  });
})();
