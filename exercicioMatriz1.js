// Elabore um algoritmo que leia uma Matriz 3×3 de números inteiros e em seguida, mostre na tela:
// Mostrar todos os elementos da Diagonal Principal
// Mostrar todos os elementos da Diagonal Secundária
// A Soma de todos os elementos da Diagonal Principal
// A Soma de todos os elementos da Diagonal Secundária

//colocar a biblioteca readline numa variavel, pra poder usar ela mais pra baixo no código
const leia = require('readline-sync')

// criar uma matriz já com os dados atribuidos
// let matrizchata = [[1,2,3], [4,5,6], [7,8,9]]
// console.table(matrizchata)

// criando a matriz inicialmente vazia
let matriz = []

// criação do primeiro FOR, que sera responsavel por criar as linhas da nossa matriz
for (let linha = 0; linha < 3; linha++) {
  // assim que criar a linha, nessa linha, será criado uma nova lista em branco, onde receberemos os dados das colunas
  matriz[linha] = []

  // para preencher as colunas, precisamos de mais um FOR aqui dentro, e ele vai rodar varias vezes, dentro da mesma linha
  for (let coluna = 0; coluna < 3; coluna++) {
    // pedindo um dado diretamente pro usuario
    let valor = leia.questionInt('Digite um valor pra colocar na matriz: ')
    // colocando esse dado dentro da linha que estamos ali no primeiro FOR, e na coluna atual, desse segundo for aqui de dentro, exemplo: matriz[0][1], para o segundo numero solicitado
    matriz[linha][coluna] = valor

    // aqui é só pra exibir a matriz sendo criada em tempo real
    console.table(matriz)
  }
}

// criação de variaveis para gaurdar os dados solicitados do exercicio
let diagonalPrincipal = []
let diagonalSecundaria = []
let somaPrincipal = 0
let somaSecundaria = 0

// criando mais um FOR dentro do código, pra poder passar pela matriz, pegando os dados que a gente precisa
for (let contador = 0; contador < 3; contador++) {
  // para pegar a diagonal principal, precisamos pegar por exemplo: matriz[0][0] / matriz[1][1] / matriz[2][2]... o contador do FOR já vai ajudar a gente a fazer isso de maneira pratica
  // primeiramente, vamos pegar os valores da matriz, e colocar em uma lista a parte, pra poder exibir
  diagonalPrincipal[contador] = matriz[contador][contador]
  // depois, vamos guardar numa variavel, a soma dos valores que a gente ja foi pegando ali em cima
  somaPrincipal = somaPrincipal + matriz[contador][contador]

  // nesse pedaço aqui, vamos pegar a diagonal secundaria, exemplo: matriz[0][2] / matriz[1][1] / matriz[2][0]
  // nesse caso, como a matriz tem do indice 0 até o 2, podemos fazer como no código abaixo, com a parte da coluna sendo sempre (2 - contador), isso vai fazer a contagem correta do exemplo acima
  // se a matriz fosse maior, seria só trocar o numero 2 pelo numero do indice maximo da matriz.
  diagonalSecundaria[contador] = matriz[contador][2 - contador]
  somaSecundaria = somaSecundaria + matriz[contador][2 - contador]
}

// console.log pra exibir os resultados finais, só pegando os dados que já conseguimos ali em cima, e exibindo na tela mesmo
console.log('----------------------------------------');
console.log(`Diagonal principal: ${diagonalPrincipal}`);
console.log(`Soma dos elementos da diagonal principal: ${somaPrincipal}`);
console.log('----------------------------------------');
console.log(`Diagonal secundaria: ${diagonalSecundaria}`);
console.log(`Soma dos elementos da diagonal secundaria: ${somaSecundaria}`);