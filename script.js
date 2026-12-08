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

/* =========================================
   MENTIONS LÉGALES ET RGPD
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Année automatique dans le pied de page
    const yearElement = document.getElementById("legal-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Menu responsive
    const menuButton = document.querySelector(".legal-menu-toggle");
    const navigation = document.querySelector(".legal-navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("is-open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        // Fermeture après sélection d'un lien
        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("is-open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Ouvrir le menu");

                menuButton.textContent = "☰";

            });

        });

    }

});
