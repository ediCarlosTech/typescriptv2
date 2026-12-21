"use strict";
const btnMobile = document.getElementById('btn-mobile');
function toggleMenu(event) {
    const nav = document.getElementById('nav');
    const button = event.currentTarget;
    if (button instanceof HTMLElement && nav) {
        const active = nav?.classList.contains('active');
        if (active) {
            nav.classList.remove('active');
            button.setAttribute('aria-label', 'Abrir Menu');
            button.setAttribute('aria-expanded', 'false');
        }
        else {
            nav.classList.add('active');
            button.setAttribute('aria-label', 'Fechar Menu');
            button.setAttribute('aria-expanded', 'true');
        }
    }
}
btnMobile?.addEventListener('pointerdown', toggleMenu);
