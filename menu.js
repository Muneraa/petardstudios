// Je récupère le bouton qui ouvre et ferme le menu mobile.
const navToggle = document.querySelector('.nav-toggle');

// Je récupère le panneau qui contient les liens mobiles.
const navMobilePanel = document.querySelector('.nav-mobile-panel');

// Je récupère tous les liens du panneau mobile pour le refermer après un clic.
const navMobileLinks = document.querySelectorAll('.nav-mobile-links a');

// Je vérifie que les éléments existent avant de lancer le comportement.
if (navToggle && navMobilePanel) {
  // Je crée une fonction simple pour ouvrir ou fermer le panneau.
  const toggleMenu = () => {
    // Je lis l'état actuel du panneau.
    const isOpen = navMobilePanel.getAttribute('data-open') === 'true';

    // Je passe à l'état inverse.
    navMobilePanel.setAttribute('data-open', String(!isOpen));

    // Je mets à jour l'information d'accessibilité du bouton.
    navToggle.setAttribute('aria-expanded', String(!isOpen));

    // Je change le symbole affiché pour aider la lecture.
    navToggle.textContent = isOpen ? '☰' : '✕';
  };

  // J'ouvre ou je ferme le menu quand on clique sur le bouton.
  navToggle.addEventListener('click', toggleMenu);

  // Je referme le menu après un clic sur un lien mobile.
  navMobileLinks.forEach((link) => {
    // J'écoute le clic sur chaque lien.
    link.addEventListener('click', () => {
      // Je referme visuellement le panneau.
      navMobilePanel.setAttribute('data-open', 'false');

      // Je remets le bouton dans son état fermé.
      navToggle.setAttribute('aria-expanded', 'false');

      // Je rétablis le symbole du menu burger.
      navToggle.textContent = '☰';
    });
  });
}
