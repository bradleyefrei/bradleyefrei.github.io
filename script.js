// =========================================================
// 0. APPARITION AU SCROLL — IntersectionObserver
// =========================================================
// On observe chaque section marquée [data-reveal] : dès qu'elle entre
// dans la zone visible de l'écran, on lui ajoute la classe .is-visible,
// ce qui déclenche la transition définie dans style.css.
const revealTargets = document.querySelectorAll('[data-reveal]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Si l'utilisateur préfère moins d'animations, on affiche tout directement
  revealTargets.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // on ne l'anime qu'une fois
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}

// =========================================================
// 1. MENU MOBILE — ouvrir/fermer la navigation sur petit écran
// =========================================================
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  // On met à jour aria-expanded pour l'accessibilité (lecteurs d'écran)
  navToggle.setAttribute('aria-expanded', isOpen);
});

// On referme le menu automatiquement quand on clique sur un lien
primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// 2. COPIER L'EMAIL EN UN CLIC — utilise l'API Clipboard du navigateur
// =========================================================
const copyBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');

// (ce bloc n'existe que sur la page d'accueil)
if (copyBtn) copyBtn.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;

  try {
    // navigator.clipboard.writeText est asynchrone : on attend le résultat
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = `Email copié : ${email}`;
  } catch (err) {
    // Si l'API clipboard échoue (ex: vieux navigateur), on affiche l'email
    copyFeedback.textContent = `Copie impossible, voici l'email : ${email}`;
  }

  // Le message disparaît après 3 secondes
  setTimeout(() => {
    copyFeedback.textContent = '';
  }, 3000);
});

// =========================================================
// 3. ANNÉE AUTOMATIQUE DANS LE FOOTER
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// 4. COMPÉTENCES — compteur « x / y faites » sur chaque bouton déroulant
// =========================================================
// Il compte les lignes <li data-statut="fait"> : rien à modifier ici.
document.querySelectorAll('.skill-card').forEach((card) => {
  const total = card.querySelectorAll('.skill-list li').length;
  const done = card.querySelectorAll('.skill-list li[data-statut="fait"]').length;
  card.querySelector('.skill-count').textContent = `${done} / ${total} faites`;
});

// =========================================================
// 5. TABLEAU DE SUIVI — flèches pour défiler à gauche et à droite
// =========================================================
const sheetScroll = document.getElementById('sheetScroll');
const sheetNav = document.getElementById('sheetNav');

// (ce bloc n'existe que sur la page du tableau)
if (sheetScroll && sheetNav) {
  const arrows = sheetNav.querySelectorAll('.sheet-arrow');

  const updateArrows = () => {
    const max = sheetScroll.scrollWidth - sheetScroll.clientWidth;
    sheetNav.hidden = max <= 1; // tout est visible : pas besoin de flèches
    arrows[0].disabled = sheetScroll.scrollLeft <= 1;
    arrows[1].disabled = sheetScroll.scrollLeft >= max - 1;
  };

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      sheetScroll.scrollBy({
        left: Number(arrow.dataset.dir) * sheetScroll.clientWidth * 0.7,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  sheetScroll.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  updateArrows();
}
