(function () {
  'use strict';

  const L = window.CatflowLanding || {};
  const mount = document.getElementById('landing-root');
  if (mount) {
    mount.innerHTML =
      (L.renderNavbar ? L.renderNavbar() : '') +
      '<main id="main-content">' +
      (L.renderHero ? L.renderHero() : '') +
      (L.renderProblemSolution ? L.renderProblemSolution() : '') +
      (L.renderFeatures ? L.renderFeatures() : '') +
      (L.renderPreview ? L.renderPreview() : '') +
      (L.renderPricing ? L.renderPricing() : '') +
      (L.renderFaqAndCta ? L.renderFaqAndCta() : '') +
      '</main>' +
      (L.renderFooter ? L.renderFooter() : '');
  }

  let sectionRevealObserver = null;

  function initSectionReveals() {
    const sections = Array.from(document.querySelectorAll('#landing-root [data-reveal]:not(.is-visible)'));
    if (sections.length === 0) return;
    if (!('IntersectionObserver' in window)) {
      sections.forEach(function (section) { section.classList.add('is-visible'); });
      return;
    }

    let remaining = sections.length;
    sectionRevealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        sectionRevealObserver.unobserve(entry.target);
        remaining -= 1;
      });
      if (remaining === 0) {
        sectionRevealObserver.disconnect();
        sectionRevealObserver = null;
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    sections.forEach(function (section) { sectionRevealObserver.observe(section); });
  }

  function pauseSectionReveals() {
    if (!sectionRevealObserver) return;
    sectionRevealObserver.disconnect();
    sectionRevealObserver = null;
  }

  initSectionReveals();

  let lastFocusedEl = null;
  let fullDemoMounted = false;

  // Muat pratinjau demo (dari payload inline di bundle Canvas atau demo.html pada proyek modular)
  function setFrameDemoSource(frameEl) {
    if (!frameEl) return;
    if (typeof window.__CATFLOW_DEMO_HTML__ === 'string' && window.__CATFLOW_DEMO_HTML__.length > 0) {
      frameEl.srcdoc = window.__CATFLOW_DEMO_HTML__;
    } else {
      frameEl.src = 'demo.html';
    }
  }

  setFrameDemoSource(document.getElementById('hero-demo-frame'));

  function closeMobileNav() {
    const panel = document.getElementById('mobile-nav-panel');
    const btn = document.getElementById('btn-mobile-nav-open');
    if (panel) panel.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  let pendingDemoView = 'dashboard';

  function sendDemoView(frameEl, viewName) {
    if (!frameEl || !frameEl.contentWindow || !viewName) return;
    try {
      frameEl.contentWindow.postMessage({ type: 'catflow:navigate', view: viewName }, '*');
    } catch (e) {}
  }

  function openDemoView(targetView) {
    const viewName = targetView || 'dashboard';
    pendingDemoView = viewName;
    const landingShell = document.getElementById('landing-root');
    const demoShell = document.getElementById('demo-shell');
    const fullFrame = document.getElementById('full-demo-frame');
    pauseSectionReveals();
    if (!fullDemoMounted && fullFrame) {
      fullFrame.addEventListener('load', function () {
        sendDemoView(fullFrame, pendingDemoView);
      });
      setFrameDemoSource(fullFrame);
      fullDemoMounted = true;
    } else if (fullFrame) {
      sendDemoView(fullFrame, viewName);
    }
    landingShell.classList.add('hidden');
    demoShell.classList.remove('hidden');
    demoShell.classList.add('flex');
    closeMobileNav();
    if (window.location.hash !== '#/demo') {
      try { window.history.replaceState(null, '', '#/demo'); } catch (e) {}
    }
  }

  function closeDemoView(targetAnchor) {
    const landingShell = document.getElementById('landing-root');
    const demoShell = document.getElementById('demo-shell');
    demoShell.classList.add('hidden');
    demoShell.classList.remove('flex');
    landingShell.classList.remove('hidden');
    initSectionReveals();
    try { window.history.replaceState(null, '', targetAnchor || '#top'); } catch (e) {}
    if (targetAnchor) {
      const el = document.querySelector(targetAnchor);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function openMayarModal(planKey) {
    lastFocusedEl = document.activeElement;
    const meta = (window.CATFLOW_PLAN_META && window.CATFLOW_PLAN_META[planKey]) || { name: 'CATFLOW', price: '', period: '' };
    document.getElementById('mayar-modal-summary').textContent =
      'Pilihan kamu: Paket ' + meta.name + ' (' + meta.price + meta.period + ').';
    document.getElementById('mayar-modal-key').textContent = planKey;
    const overlay = document.getElementById('mayar-modal-overlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    document.getElementById('btn-mayar-modal-ok').focus();
  }

  function closeMayarModal() {
    const overlay = document.getElementById('mayar-modal-overlay');
    if (!overlay || overlay.classList.contains('hidden')) return;
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  const mobileBtn = document.getElementById('btn-mobile-nav-open');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', function () {
      const panel = document.getElementById('mobile-nav-panel');
      const isHidden = panel.classList.toggle('hidden');
      this.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
    });
  }

  document.querySelectorAll('[data-close-mobile-nav]').forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  document.querySelectorAll('[data-route-demo]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetView = btn.getAttribute('data-route-demo') || 'dashboard';
      closeMayarModal();
      openDemoView(targetView);
    });
  });

  document.getElementById('btn-back-to-landing').addEventListener('click', function () {
    closeDemoView('#top');
  });

  document.getElementById('btn-demo-to-pricing').addEventListener('click', function (e) {
    e.preventDefault();
    closeDemoView('#harga');
  });

  document.querySelectorAll('[data-mayar-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const planKey = btn.getAttribute('data-mayar-plan');
      const cfg = window.CATFLOW_MAYAR_CONFIG || {};
      const checkoutUrl = String(cfg[planKey] || '').trim();
      if (checkoutUrl && checkoutUrl.indexOf('https://') === 0) {
        window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
      } else {
        openMayarModal(planKey);
      }
    });
  });

  document.getElementById('btn-close-mayar-modal').addEventListener('click', closeMayarModal);
  document.getElementById('btn-mayar-modal-ok').addEventListener('click', closeMayarModal);
  document.getElementById('btn-mayar-open-demo').addEventListener('click', function () {
    closeMayarModal();
    openDemoView();
  });

  document.getElementById('mayar-modal-overlay').addEventListener('click', function (e) {
    if (e.target === e.currentTarget) closeMayarModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMayarModal();
      closeMobileNav();
    }
  });

  if (window.location.hash === '#/demo') {
    openDemoView();
  }
})();
