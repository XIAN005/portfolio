/* Filtres, fiches projet, thème, navigation et progression.
   Aucune dépendance. */

(() => {
  /* ---------- Filtres de projets ---------- */

  const cards = Array.from(document.querySelectorAll('.card'));
  const filters = Array.from(document.querySelectorAll('.filter'));

  const applyFilter = (tag) => {
    cards.forEach((card) => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const visible = tag === 'all' || tags.includes(tag);
      card.classList.toggle('is-hidden', !visible);
    });
  };

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      filters.forEach((b) => {
        b.classList.toggle('is-active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      });
      applyFilter(button.dataset.filter || 'all');
    });
  });

  /* ---------- Fiches projet ---------- */

  const sheet = document.getElementById('project-sheet');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetKind = document.getElementById('sheet-kind');
  const sheetBody = document.getElementById('sheet-body');
  const sheetClose = document.getElementById('sheet-close');

  if (sheet && sheet.showModal) {
    document.querySelectorAll('.detail-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const card = button.closest('.card');
        const source = document.getElementById(`detail-${button.dataset.detail}`);
        if (!card || !source) return;

        const title = card.querySelector('h3');
        const kind = card.querySelector('.kind');
        sheetTitle.textContent = title ? title.textContent.trim() : '';
        sheetKind.textContent = kind ? kind.textContent.trim() : '';
        sheetBody.innerHTML = source.innerHTML;
        sheet.showModal();
      });
    });

    sheetClose?.addEventListener('click', () => sheet.close());

    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) sheet.close();
    });
  }

  /* ---------- Thème clair / sombre ---------- */

  const themeButton = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const dark = theme === 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else document.documentElement.removeAttribute('data-theme');

    if (themeButton) {
      themeButton.setAttribute('aria-pressed', String(dark));
      themeButton.setAttribute('aria-label', dark ? 'Activer le mode clair' : 'Activer le mode sombre');
      const label = themeButton.querySelector('.theme-label');
      if (label) label.textContent = dark ? 'Clair' : 'Sombre';
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', dark ? '#14150f' : '#f2efe6');
    }
  };

  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  themeButton?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
  });

  /* ---------- Navigation mobile ---------- */

  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');

  const setNav = (open) => {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };

  navToggle?.addEventListener('click', () => {
    setNav(!nav.classList.contains('is-open'));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNav(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setNav(false);
  });

  document.addEventListener('click', (event) => {
    if (!nav || !navToggle || !nav.classList.contains('is-open')) return;
    if (!nav.contains(event.target) && !navToggle.contains(event.target)) setNav(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) setNav(false);
  });

  /* ---------- Progression et section active ---------- */

  const bar = document.getElementById('progress-bar');
  let ticking = false;

  const updateProgress = () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? window.scrollY / height : 0;
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  const navLinks = Array.from(document.querySelectorAll('.masthead nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Apparition douce et année ---------- */

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.card, .about-grid > *, .contact-grid > *');
    targets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach((el) => observer.observe(el));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
