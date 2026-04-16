let display = document.getElementById('display');
let operacaoAtual = '';
let operadorSelecionado = '';
let resultado = 0;

function adicionarNumero(numero) {
    if (display.innerText === '0' && numero !== '.') {
        display.innerText = numero;
    } else if (numero === '.' && display.innerText.includes('.')) {
        return;
    } else {
        display.innerText += numero;
    }
    operacaoAtual = display.innerText;
}

function adicionarOperacao(operador) {
    if (operacaoAtual === '') {
        return;
    }
    
    if (operadorSelecionado !== '') {
        calcular();
    }
    
    resultado = parseFloat(operacaoAtual);
    operadorSelecionado = operador;
    display.innerText = '0';
    operacaoAtual = '';
}

function calcular() {
    if (operacaoAtual === '' || operadorSelecionado === '') {
        return;
    }
    
    let numero2 = parseFloat(operacaoAtual);
    let resultadoOperacao;
    
    switch(operadorSelecionado) {
        case '+':
            resultadoOperacao = resultado + numero2;
            break;
        case '-':
            resultadoOperacao = resultado - numero2;
            break;
        case '*':
            resultadoOperacao = resultado * numero2;
            break;
        case '/':
            if (numero2 === 0) {
                display.innerText = 'Erro';
                operacaoAtual = '';
                operadorSelecionado = '';
                return;
            }
            resultadoOperacao = resultado / numero2;
            break;
        default:
            return;
    }
    
    display.innerText = resultadoOperacao;
    operacaoAtual = resultadoOperacao.toString();
    operadorSelecionado = '';
    resultado = 0;
}

function limpar() {
    display.innerText = '0';
    operacaoAtual = '';
    operadorSelecionado = '';
    resultado = 0;
}
