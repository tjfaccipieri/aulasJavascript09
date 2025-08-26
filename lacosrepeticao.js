// FOR -> quando eu sei quantas repetições terão

// for (let i = 0; i < 5; i++) {
//   console.log(i);
//   console.log("Bom dia Pessoas");
// }

// mostrar na tela todos os numeros divisiveis por 3, no intevalo de 0 até 250
// for (let contador = 0; contador <= 250; contador++) {
//   if (contador % 3 === 0) {
//     console.log('O número ' + contador + ' é divisivel por 3 e 2 ao mesmo tempo' );
//   }
// }
// console.log('cansei');

// While -> repetir um pedaço de código enquanto uma opção for verdadeira

// while (condicao) {}
const leia = require('readline-sync')
// let continuar = false

// while (continuar) {
//   console.log('To dentro do while');
//   let opcao = leia.keyInYN('Quer continuar? sim ou nao: ')

//   if (opcao === 'nao') {
//     continuar = false
//   }
// }

// do {
//   console.log('To dentro do while');
//   let opcao = leia.keyInYN('Quer continuar? sim ou nao: ')

//   if (opcao === 'nao') {
//     continuar = false
//   }
// } while (continuar)

// console.log('cansei');


// Array -> vetor unidimencional / uma unica linha
// let listaNomes = []
// let continuar = true
// let indice = 0

// do {
//   listaNomes[indice] = leia.question('Digite um nome: ')
//   indice = indice + 1

//   continuar = leia.keyInYN('Deseja colocar mais um nome')
// } while(continuar)

// for (let nome of listaNomes) {
//   console.log('Nome: ' + nome);
// }


// indice
// let lista = [0,1,2,3,4,5]
// let numero = leia.questionInt('Manda um numero ai: ')
// console.log(` o numero digitado está na posição ${lista.indexOf(numero)} da lista`);