/*
Document Object Model
O navegador transformar o HTML em uma arvore de elementos que o js consegue manipular

getElementById() = Busca o valor por 
querySelector() = Seleciona o primeiro seletor
querySelectorAll() pega todos os valores

//Exemplos de manipulação de conteudos
*/
let titulo = document.querySelector('.titulo')
titulo.innerHTML = "Novo Titulo"
titulo.style.color = 'red'
titulo.style.border = '2px solid black'
titulo.style.padding = '20px'


