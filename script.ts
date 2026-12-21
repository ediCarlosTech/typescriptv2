// Exercício
// Crie uma função que arredonda um valor passado para cima.
// A função pode receber string ou number.
// A função deve retornar o mesmo tipo que ela receber.

// my solution
function arredondar(valor: string): string;
function arredondar(valor: number): number;
function arredondar(valor: string | number): string | number {

  if (typeof valor === 'string') {

    let arredondamento = Math.ceil(Number(valor));

    return String(arredondamento);
  } else {
    return Math.ceil(valor);
  }
}

console.log(arredondar('1.3'));
console.log(arredondar(2.3));