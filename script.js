// Mensagem executada automaticamente assim que a página carrega
console.log("Página carregada com sucesso! A consola está pronta.");

// 1. Saída na Consola do Navegador (ideal para programadores testarem variáveis e erros)
function mostrarNaConsola() {
    let nome = "Aluno de AIB";
    let idade = 17;
    
    // console.log() imprime informação normal
    console.log("Olá, " + nome + "! Tens " + idade + " anos.");
    
    // console.warn() imprime um aviso a amarelo
    console.warn("Isto é um exemplo de aviso na consola.");
    
    // console.error() imprime um erro a vermelho
    console.error("Isto é uma simulação de erro na consola.");
    
    // console.table() organiza objetos ou arrays numa tabela visual
    console.table({ Tema: "Saída de Dados", Disciplina: "AIB", Estado: "Concluído" });
}

// 2. Saída através de caixa de diálogo (interrompe a navegação até o utilizador clicar em OK)
function mostrarAlerta() {
    window.alert("Atenção! Isto é uma saída de dados através de window.alert().");
}

// 3. Saída diretamente no HTML (manipulação do DOM - o método mais usado em sites reais)
function mostrarNaPagina() {
    // Seleciona o elemento HTML pelo seu ID
    let caixa = document.getElementById("caixa-resultado");
    
    // Altera o conteúdo HTML interno desse elemento
    caixa.innerHTML = "Sucesso! Este texto foi inserido dinamicamente pelo JavaScript usando <code>innerHTML</code>.";
}