// Apparition des sections au scroll
const sections = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
sections.forEach(function (section) { observer.observe(section); });

// Menu mobile
const bouton = document.getElementById('navToggle');
const menu = document.getElementById('primaryNav');
bouton.addEventListener('click', function () {
    const ouvert = menu.classList.toggle('is-open');
    bouton.setAttribute('aria-expanded', ouvert);
});
menu.addEventListener('click', function () {
    menu.classList.remove('is-open');
    bouton.setAttribute('aria-expanded', false);
});

// Copier l'email (page d'accueil)
const copier = document.getElementById('copyEmailBtn');
const message = document.getElementById('copyFeedback');
if (copier) {
    copier.addEventListener('click', async function () {
        const email = copier.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            message.textContent = 'Email copié : ' + email;
        } catch (erreur) {
            message.textContent = "Copie impossible, voici l'email : " + email;
        }
        setTimeout(function () { message.textContent = ''; }, 3000);
    });
}

// Année du footer
document.getElementById('year').textContent = new Date().getFullYear();

// Compteur des compétences
document.querySelectorAll('.skill-card').forEach(function (carte) {
    const total = carte.querySelectorAll('li').length;
    const faites = carte.querySelectorAll('li[data-statut="fait"]').length;
    carte.querySelector('.skill-count').textContent = faites + ' / ' + total + ' faites';
});

// Flèches du tableau de suivi
const tableau = document.getElementById('sheetScroll');
const fleches = document.getElementById('sheetNav');
if (tableau) {
    const boutons = fleches.querySelectorAll('button');
    const afficherFleches = function () {
        const max = tableau.scrollWidth - tableau.clientWidth;
        fleches.hidden = max <= 1;
        boutons[0].disabled = tableau.scrollLeft <= 1;
        boutons[1].disabled = tableau.scrollLeft >= max - 1;
    };
    boutons[0].addEventListener('click', function () { tableau.scrollBy({ left: -500 }); });
    boutons[1].addEventListener('click', function () { tableau.scrollBy({ left: 500 }); });
    tableau.addEventListener('scroll', afficherFleches);
    window.addEventListener('resize', afficherFleches);
    afficherFleches();
}
