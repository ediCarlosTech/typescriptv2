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

// console.log(typeof total);

// if (total) {
//   console.log('total foi definido');
// } else {
//   console.log('total não foi definido.');
// }

interface Product {
  nome?: string;
}

const jogo: Product = {
  nome: "Ragnarok",
}

const livro: Product = {

}

jogo.nome?.toLowerCase();

if (livro.nome) {
  livro.nome.toLowerCase();
}