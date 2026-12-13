(() => {
  // ---- Apply persisted language & text scale ----
  const savedLang = localStorage.getItem('bk2-lang') || 'en';
  if (savedLang === 'bn') document.documentElement.classList.add('lang-bn');
  const savedScale = parseFloat(localStorage.getItem('bk2-scale') || '1');
  if (savedScale >= 0.85 && savedScale <= 1.18) {
    document.documentElement.style.setProperty('--site-scale', String(savedScale));
  }

  // ---- Highlight current page in navbar ----
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.site-nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase() || 'index.html';
    if (href === file) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // ---- Language switch buttons ----
  document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langSwitch;
      document.documentElement.classList.toggle('lang-bn', lang === 'bn');
      localStorage.setItem('bk2-lang', lang);
    });
  });

  // ---- Font size controls (A- / A / A+) ----
  document.querySelectorAll('[data-text-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.textScale;
      let next = 1;
      const cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-scale')) || 1;
      if (mode === 'dec') next = Math.max(0.88, +(cur - 0.06).toFixed(2));
      else if (mode === 'inc') next = Math.min(1.16, +(cur + 0.06).toFixed(2));
      document.documentElement.style.setProperty('--site-scale', String(next));
      localStorage.setItem('bk2-scale', String(next));
    });
  });

  // ---- Mobile nav toggle ----
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuPanel = document.getElementById('mobile-nav-panel');
  if (mobileToggle && mobileMenuPanel) {
    mobileToggle.addEventListener('click', () => {
      const isHidden = mobileMenuPanel.classList.toggle('hidden');
      mobileToggle.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  // ---- Modal helper ----
  const modal = document.getElementById('site-modal');
  const modalTitle = document.getElementById('site-modal-title');
  const modalBody = document.getElementById('site-modal-body');
  const modalClose = document.getElementById('site-modal-close');

  function openModal(title, html) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.innerHTML = title;
    modalBody.innerHTML = html;
    modal.showModal();
  }
  modalClose?.addEventListener('click', () => modal.close());
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  // ---- Population: Show remaining 7 villages ----
  const showVillagesBtn = document.getElementById('show-more-villages-btn');
  const extraVillagesRow = document.getElementById('show-more-villages-row');
  if (showVillagesBtn && extraVillagesRow) {
    showVillagesBtn.addEventListener('click', () => {
      const hiddenRows = document.querySelectorAll('tr.extra-village-row');
      hiddenRows.forEach((r) => { r.hidden = false; });
      extraVillagesRow.hidden = true;
    });
  }

  // ---- Gallery Category Filters ----
  const galleryTabs = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('#gallery-grid figure');
  if (galleryTabs.length && galleryItems.length) {
    galleryTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.galleryFilter;
        galleryTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        galleryItems.forEach((fig) => {
          fig.hidden = cat !== 'all' && fig.dataset.cat !== cat;
        });
      });
    });
  }

  // ---- Gallery More Photos button ----
  const morePhotosBtn = document.getElementById('more-photos-btn');
  if (morePhotosBtn) {
    morePhotosBtn.addEventListener('click', () => {
      document.querySelectorAll('#gallery-grid figure.extra-photo').forEach((fig) => {
        fig.hidden = false;
      });
      morePhotosBtn.hidden = true;
    });
  }

  // ---- Interactive clicks (Lightboxes, Notice previews, Camps, Portal notices) ----
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal-title]');
    if (trigger) {
      e.preventDefault();
      const title = trigger.dataset.modalTitle;
      const body = trigger.dataset.modalHtml || '<p class="text-slate-600">Details are published at Bilkanda II Gram Panchayat office.</p>';
      openModal(title, body);
      return;
    }

    const photoTrigger = e.target.closest('[data-lightbox-src]');
    if (photoTrigger) {
      e.preventDefault();
      const src = photoTrigger.dataset.lightboxSrc;
      const cap = photoTrigger.dataset.lightboxCaption || '';
      openModal(cap || 'Photo Preview', `<div class="rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-200"><img src="${src}" alt="${cap}" class="w-full max-h-[65dvh] object-contain mx-auto"></div>${cap ? `<p class="mt-2.5 text-sm font-medium text-slate-700">${cap}</p>` : ''}`);
    }
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[data-ambient-video]').forEach((v) => v.pause());
  }
})();
