// Criar um menu de opções para o usuario, onde:
// 1 - Sacar um valor
// 2 - Depositar um valor
// 3 - Ver o saldo
// 0 - Sair
// se for digitado qlquer outro valor, dar uma mensagem de opção inválida

const leia = require('readline-sync')

let opcao
// console.log('(1 - Sacar | 2 - Depositar | 3 - Ver saldo | 0 - Sair)');
// opcao = leia.questionInt('Selecione o que fazer: ')

// Fazendo isso com IF
// if (opcao == 1) {
//   console.log('Sacando dinheiro');
// } else if (opcao == 2) {
//   console.log('Depositando dinheiro');
// } else if (opcao == 3) {
//   console.log('Vendo o saldo');
// } else if (opcao == 0) {
//   console.log('Saindo, valeus');
// } else {
//   console.log('Opção inválida');
// }

// Fazendo com SWITCH/CASE

// switch (opcao) {
//   case 1:
//     console.log('Sacando dinheiro');
//     break

//   case 2:
//     console.log('Depositando dinheiro');
//     break

//   case 3:
//     console.log('Vendo o saldo.. =/');
//     break

//   case 0:
//     console.log('saindo');
//     break

//   default:
//     console.log('digita certo ai');
//     break
// }

if (2 === '2') {
  console.log('são iguais');
} else {
  console.log('não são iguais');
}

2 === '2' ? console.log('é igual') : console.log('é diferente')

2 === 2 && console.log('é igual')