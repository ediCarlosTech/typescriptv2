"use strict";
function abortar(mensagem) {
    throw new Error(mensagem);
}
abortar("Um erro ocorreu");
console.log("Tente novamente");
