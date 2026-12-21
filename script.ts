function abortar(mensagem: string): never {
  throw new Error(mensagem);
}

abortar("Um erro ocorreu");
console.log("Tente novamente");