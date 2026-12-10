document.addEventListener("DOMContentLoaded", () => {

    const steps = document.querySelectorAll(".step");
    const iframe = document.getElementById("experienceFrame");

    steps.forEach(step => {
        step.addEventListener("click", () => {

            if (step.classList.contains("active")) return;

            // changement d'état des boutons
            steps.forEach(s => s.classList.remove("active"));
            step.classList.add("active");

            // animation sortie iframe
            iframe.classList.add("iframe-exit");

            setTimeout(() => {
                iframe.src = step.dataset.src;
                // ← suppression du scroll automatique ici
            }, 300);
        });
    });

    iframe.addEventListener("load", () => {
        iframe.classList.remove("iframe-exit");
        iframe.classList.add("iframe-enter");
    });

});

const nav = document.querySelector(".project-nav");
const indicators = document.querySelector(".scroll-indicators");

function updateIndicators() {
    if (nav.scrollLeft > 5) {
        indicators.classList.add("visible");
        indicators.querySelector(".left-indicator").style.opacity = "1";
    } else {
        indicators.querySelector(".left-indicator").style.opacity = "0";
    }

    if (nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 5) {
        indicators.querySelector(".right-indicator").style.opacity = "1";
    } else {
        indicators.querySelector(".right-indicator").style.opacity = "0";
    }
}

// Événement scroll
nav.addEventListener("scroll", updateIndicators);
window.addEventListener("resize", updateIndicators);
updateIndicators();
