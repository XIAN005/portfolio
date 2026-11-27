/* Filtres de projets + apparition au défilement.
   Aucune dépendance. */

(() => {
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

  // Apparition douce, désactivée si l'utilisateur préfère moins de mouvement.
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
