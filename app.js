
let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
  const campo = document.querySelector(tag);
  campo.innerHTML = texto;
}

exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);
document.querySelector('.container__input').addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    verificarChute();
  }
});

function verificarChute() {
  const chute = parseInt(document.querySelector('input').value, 10);

  if (!chute || chute < 1 || chute > 10) {
    exibirTextoNaTela('p', 'Digite um número válido entre 1 e 10');
    return;
  }

  if (chute === numeroSecreto) {
    exibirTextoNaTela('h1', 'Voce acertou!');
    const palavraTentativas = tentativas === 1 ? 'tentativa' : 'tentativas';
    const mensagemTentativas = `Voce descobriu o número secreto com ${tentativas} ${palavraTentativas}!`;
    exibirTextoNaTela('p', mensagemTentativas);
    document.getElementById('reiniciar').removeAttribute('disabled');
    document.querySelector('input').setAttribute('disabled', 'disabled');
  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela('p', 'O número secreto é menor');
    } else {
      exibirTextoNaTela('p', 'O número secreto é maior');
    }
    tentativas++;
    limparCampo();
  }
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  tentativas = 1;
  exibirTextoNaTela('h1', 'Jogo do número secreto');
  exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
  document.getElementById('reiniciar').setAttribute('disabled', 'disabled');
  const input = document.querySelector('input');
  input.value = '';
  input.removeAttribute('disabled');
  input.focus();
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * 10 + 1);
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
      return gerarNumeroAleatorio();
    } else {
      listaDeNumerosSorteados.push(numeroEscolhido);
      console.log(listaDeNumerosSorteados);
      return numeroEscolhido;
    }
}
function limparCampo() {
  const chute = document.querySelector('input');
  chute.value = '';
  chute.focus();
}
