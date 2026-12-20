"use strict";
let total = 10;
total = '200';
function preencherDados(dados) {
    document.body.innerHTML += `
    <div>
      <h2>${dados.nome}</h2>
      <p>${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? 'sim' : 'não'}</p>
    </div>
  `;
}
const computador = {
    nome: "Computador",
    preco: 2000,
    teclado: true
};
preencherDados(computador);
preencherDados({
    nome: "Notebook",
    preco: 2500,
    teclado: false
});
function pintarCategoria(categoria) {
    console.log(categoria);
    if (categoria === 'design') {
        console.log('Pintar Vermelho');
    }
}
pintarCategoria('codigo');
