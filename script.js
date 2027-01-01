/* Filtres, fiches projet, thème, navigation et progression.
   Aucune dépendance. */

(() => {
  /* ---------- Langue de l'interface ---------- */

  const isFr = (document.documentElement.lang || 'en').toLowerCase().startsWith('fr');
  const ui = isFr
    ? {
        project: 'projet',
        projects: 'projets',
        day: 'Jour',
        night: 'Nuit',
        lightLabel: 'Activer le thème jour',
        darkLabel: 'Activer le thème nuit',
      }
    : {
        project: 'project',
        projects: 'projects',
        day: 'Day',
        night: 'Night',
        lightLabel: 'Switch to light theme',
        darkLabel: 'Switch to dark theme',
      };

  /* ---------- Filtres de projets ---------- */

  const cards = Array.from(document.querySelectorAll('.card'));
  const filters = Array.from(document.querySelectorAll('.filter'));

  const counter = document.getElementById('filter-count');

  const applyFilter = (tag) => {
    cards.forEach((card) => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const visible = tag === 'all' || tags.includes(tag);
      card.classList.toggle('is-hidden', !visible);
    });

    if (counter) {
      const count = cards.filter((card) => !card.classList.contains('is-hidden')).length;
      counter.textContent = `${String(count).padStart(2, '0')} ${count === 1 ? ui.project : ui.projects}`;
    }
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
      themeButton.setAttribute('aria-label', dark ? ui.lightLabel : ui.darkLabel);
      const label = themeButton.querySelector('.theme-label');
      if (label) label.textContent = dark ? ui.day : ui.night;
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', dark ? '#000000' : '#f5f5f3');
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

  /* ---------- Activité GitHub (fichier généré chaque jour) ---------- */

  const renderActivity = async () => {
    const total = document.getElementById('contrib-total');
    if (!total) return;

    let data = null;
    try {
      const response = await fetch('activity.json', { cache: 'no-store' });
      if (response.ok) data = await response.json();
    } catch (e) {}

    if (!data) {
      const fallback = document.getElementById('activity-fallback');
      if (fallback) {
        try { data = JSON.parse(fallback.textContent); } catch (e) {}
      }
    }
    if (!data) return;

    total.textContent = String(data.total);

    const streak = document.getElementById('contrib-streak');
    if (streak) streak.textContent = String(data.streak);

    const updated = document.getElementById('contrib-updated');
    if (updated) updated.textContent = data.updated;

    const grid = document.getElementById('contrib-grid');
    if (grid && Array.isArray(data.days)) {
      const cells = data.days.slice(-91).map((count) => {
        const cell = document.createElement('i');
        if (count > 0) cell.className = `l${Math.min(4, Math.ceil(count / 2))}`;
        return cell;
      });
      grid.replaceChildren(...cells);
    }
  };
  renderActivity();

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
