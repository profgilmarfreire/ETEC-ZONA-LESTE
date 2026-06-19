//Mensagem no console
//console.log("Seja bem vindo")

//Comentarios de 1 linha //
// comentários multi-linhas /* */

/*
variaveis
var - varialvel global legada-antiga
let - variaveis que mudam de valor
const - variaveis que não mudam de valor
typeof - retorna qual o tipo de variavel

let num1 = 10
let num2 = 10.5
let nome = "Gilmar"
let verdade = true
let numero
let numero2 = null
console.log( typeof num1)
console.log( typeof num2)
console.log( typeof nome)
console.log( typeof verdade)
console.log( typeof nome)
console.log( typeof numero)
console.log( typeof numero2)

//conversão de tipos de dados
let num1 = Number(prompt("Escreve o primeiro numero"))
let num2 = Number(prompt("Escreva o segundo numero"))
let soma = num1 + num2
console.log(soma)

let texto = String(soma)
console.log(typeof texto)

//operadores matemáticos
+ soma
- subtração
* Multiplicação
/ divisão
% MOD ou resto da divisão
** potenciação


let num1 = 10
let num2 = 5

let soma = num1 + num2
let sub = num1 - num2
let mult = num1 * num2
let div = num1 / num2
let porcentagem = num1*(num2/100) 
let exp = num1 ** num2
let rest = num1 % num2

console.log(soma, sub, mult, div, porcentagem, exp, rest)

//operadores relacionais 

== igual
=== extritamente igual
!= diferente
> maior
< menor
>= maior igual
<= igual


exemplos

let num1 = 10
let num2 = 5

console.log(num1 == num2)
console.log(num1 === num2)
console.log(num1 > num2)
console.log(num1 < num2)
console.log(num1 >= num2)
console.log(num1 <= num2)
console.log(num1 != num2)

// operadores lógicos

&& and ou e
|| ou
! nao

exemplos

let logado = true
let admin = true

console.log(!(logado && admin))



//if/else
//exemplo
let idade = 17
if(idade >= 18){
    console.log("Maior de idade")
}else{
        console.log("Menor de idade")
    }

//switch

let dia = 2
switch(dia){
    case 1: 
        console.log("Domingo")
    break
    case 2:
         console.log("Segunda")
         break
    default: console.log("Entrada invalida")
}

//Laços de repetição
podem ser
for(para) = quanto vc sabe quantas vezes repete

while(enquanto) só sair do loop quando atender uma condição

do while = entre no loop pelo menos 1 vez



for(let i = 0; i <=5; i++){
    console.log("O valor de i é: " + i)
}

let condicao = 0

while(condicao <=5){
    console.log("Contagem progressiva: " + condicao)
    condicao++
}

let numero = 5
do{
    console.log(numero)
    numero--
}while(numero >= -1 )

// Funções
função ela pode retornar um valor ou nao
pode ser função direta
ou função com retorno
*sempre uma função tem que abrir e fechar parenteses
para a função ser executada sempre voce deve chamar ela



//função simples

function saudacao(){
    console.log("Seja bem vindo a minha aula de JS")
}

saudacao()

// função com retorno (ARGUMENTOS / PARAMENTROS)

function somar(num1, num2){
    let soma = num1 + num2
    return console.log(soma)
}



somar(20,395)


// arrays

arrays sao listas ou estrutura que armazena diversos valores em uma variavel organizadas por posição de indices

//exemplo



let frutas = ["Maça", "banana", "Laranja", "Pera"]

/*
frutas[0] = Maça
frutas[1] = Banana
frutas[2] = Laranja
frutas[3] = Pera

*/

/*
console.log(frutas)
console.log(frutas.length)

//principais Métodos

//Metodo de função
/*
push() adiciona
pop() remove o final
shift() remove o inicio
unshift() adiciona no inicio
length - (Faz a contagem do tamanho do array)

//Exemplos
frutas.push('Morango')
console.log(frutas)



//Objetos
 objetos armazenam dados organizados
 Objetos tem propriedade e valor

//exemplos


let aluno = {
    nome: "Gilmar",
    funcao: "Professor",
    turno: "noturno"
}
console.log(typeof aluno)
console.log(aluno)
*/