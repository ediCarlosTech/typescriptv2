"use strict";
const button = document.querySelector('button');
const config = localStorage.getItem('config');
// control flow | flow control | controle de fluxo | controle de flow
if (button) {
    button.click();
}
button?.click();
// bug, erro histórico
// console.log(typeof null);
// undefined
let total;
function teste() {
}
const jogo = {
    nome: "Ragnarok",
};
const livro = {};
jogo.nome?.toLowerCase();
if (livro.nome) {
    livro.nome.toLowerCase();
}
