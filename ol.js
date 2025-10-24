let idade = 20;
let temCarteira = true;

if (idade >= 18 && temCarteira) {
  console.log("Acesso permitido.");
}

let temPermissaoEspecial = false;
if (idade >= 18 || temPermissaoEspecial) {
  console.log("Acesso básico concedido.");
}

let usuarioAutenticado = true;
if (!usuarioAutenticado) {
  console.log("Usuário não autenticado.");
} else {
  console.log("Usuário autenticado.");
}

let soma = 0;
for (let i = 1; i <= 10; i++) {
  soma += i;
}
console.log("A soma dos primeiros 10 números naturais é: " + soma);





