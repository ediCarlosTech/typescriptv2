type NumberOrString = number | string;

let total: NumberOrString = 10;
total = '200';

interface InterfaceProduto {
  nome: string;
  preco: number;
  teclado: boolean;
}

type TypeProduto = {
  nome: string;
  preco: number;
  teclado: boolean;
}

function preencherDados(dados: InterfaceProduto) {
  document.body.innerHTML += `
    <div>
      <h2>${dados.nome}</h2>
      <p>${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? 'sim' : 'não'}</p>
    </div>
  `;
}

const computador: InterfaceProduto = {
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

type Categorias = 'design' | 'codigo' | 'descod';

function pintarCategoria(categoria: Categorias) {
  console.log(categoria);

  if (categoria === 'design') {
    console.log('Pintar Vermelho');
  }

}

pintarCategoria('codigo');