// escrever um sistema que receba 2 notas de um aluno
// veja a média, e diga se ta aprovado / recuperação / reprovado

// 1º passo: instalar a biblioteca q consegue ler o terminal
// npm install readline-sync

// 2º passo: usar a biblioteca no código
const leia = require('readline-sync')

let nota1, nota2, media

nota1 = leia.questionInt('Digite a primeira nota do aluno: ')
nota2 = leia.questionInt('Digite a segunda nota do aluno: ')

media = (nota1 + nota2) / 2
console.log(media);

if (media > 7) {
  console.log("Aluno aprovado");
} else if (media <= 7 && media >= 5) {
  console.log('Aluno de recuperação');
} else if (media < 5 && media >= 3) {
  console.log('Fazendo um pix, da pra passar');
} else {
  console.log('Aluno reprovado');
}

// If Concatenado/Encadeado => NÃO FAÇAM NA MAIORIA DOS CASOS
// if (media > 7) {
//   console.log('aprovado');
// } else {
//   if (media <7 && media > 5) {
//     console.log('recuperação');
//   } else {
//     console.log('reprovado');
//   }
// }


console.log('Obrigado por utilizar o nosso sistema <3');