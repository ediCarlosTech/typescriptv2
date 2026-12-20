"use strict";
const links = document.querySelectorAll('.link');
function ativarElemento(elemento) {
    elemento.style.color = "red";
    elemento.style.border = '2px solid red';
}
links.forEach(link => {
    console.log(link.__proto__);
    if (link instanceof HTMLElement) {
        ativarElemento(link);
    }
});
