// function retorno<variavel>(a: variavel): variavel {
//   return a;
// }

// console.log(retorno<string>('A Game'));
// console.log(retorno<number>(122));
// console.log(retorno<boolean>(true));

// Exemplo 1
// uma lista | array
// const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const frutas = ['Banana', "Pêra", "Uva", "Laranja", "Limão", "Maçã"];

// function firstFive<T>(lista: T[]): T[] {
//   return lista.slice(0, 5);
// }

// console.log(firstFive(numeros));
// console.log(firstFive(frutas).map(item => item));

// Sample 2

// function notNull<T>(arg: T) {
//   if (arg !== null) {
//     return arg;
//   }
//   else {
//     return null
//   }
// }

// notNull("Edi")?.toLowerCase();
// notNull(200)?.toFixed();

// Sample 3

function tipoDado<T>(a: T): { dado: T;  tipo: string} {
  const resultado = {
    dado: a,
    tipo: typeof a
  };

  console.log(resultado);

  return resultado;
}

tipoDado(200).tipo;
tipoDado(true).tipo;

















