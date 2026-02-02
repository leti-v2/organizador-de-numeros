

function organizarCrescente() {
    let v1 = document.getElementById('numero1').value;
    let v2 = document.getElementById('numero2').value;
    let v3 = document.getElementById('numero3').value;

    let numerosDigitados = [v1, v2, v3]
    numerosDigitados.sort((a, b) => a - b);   
    console.log(numerosDigitados);

let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo"> Os números ordenados são ${numerosDigitados} </label>`

    habilitarBotaoReiniciar()

}


function habilitarBotaoReiniciar() {
    const botao = document.getElementById('btn-reiniciar');
    botao.classList.remove('container__botao-desabilitado');
    botao.classList.add('container__botao');
}

function desabilitarBotaoReiniciar() {
    const botao = document.getElementById('btn-reiniciar');
    botao.classList.remove('container__botao');
    botao.classList.add('container__botao-desabilitado');
}

function reiniciar() {
    zerarValores('numero1');
    zerarValores('numero2');
    zerarValores('numero3');

    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    habilitarBotaoReiniciar();
} 


function zerarValores(id) {
    document.getElementById(id).value ='';
}   
    



