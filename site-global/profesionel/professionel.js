/* =====================
   FRESQUE TEMPORELLE – JS
   Même logique que personel.js :
   clic sur un item → charge le fichier HTML dans l'iframe avec animation.
===================== */

const frame = document.getElementById('experienceFrame');
const items = document.querySelectorAll('.timeline-item');

items.forEach(item => {
    item.addEventListener('click', () => {

        const src = item.dataset.src;

        // Ne rien faire si déjà actif
        if (item.classList.contains('active')) return;

        // Animation de sortie
        frame.classList.remove('iframe-enter');
        frame.classList.add('iframe-exit');

        setTimeout(() => {
            // Changer la source
            frame.src = src;

            // Animation d'entrée une fois chargée
            frame.onload = () => {
                frame.classList.remove('iframe-exit');
                frame.classList.add('iframe-enter');
            };
        }, 350);

        // Mettre à jour l'item actif
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// S'assurer que l'iframe est visible au départ
frame.classList.add('iframe-enter');
