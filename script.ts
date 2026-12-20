function normalizar(texto: string) {
  return texto.trim().toLowerCase();
}

console.log(normalizar(' DeSign '));
// console.log(normalizar(100));

async function fetchJSON(url: string) {
  const response = await fetch(url);
  const data = await response.json();
  manipularData(data);
}

fetchJSON('https://api.origamid.dev/json/cursos.json');

function manipularData(data: {nome: string}) {
  console.log(data.nome);
}