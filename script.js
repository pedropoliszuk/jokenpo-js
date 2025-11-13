const botoes = document.querySelectorAll('.botao');
const resultado = document.getElementById('mensagem');
const escolhaTexto = document.getElementById('escolha');
const reiniciar = document.getElementById('reiniciar');

const opcoes = ['pedra', 'papel', 'tesoura'];

botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    const escolhaJogador = botao.id;
    const escolhaComputador = opcoes[Math.floor(Math.random() * 3)];
    mostrarResultado(escolhaJogador, escolhaComputador);
  });
});

function mostrarResultado(jogador, computador) {
  escolhaTexto.innerHTML = `Você escolheu <b>${jogador}</b> e o computador escolheu <b>${computador}</b>.`;

  if (jogador === computador) {
    resultado.textContent = "Empate!";
    resultado.style.color = "#636e72";
  } else if (
    (jogador === 'pedra' && computador === 'tesoura') ||
    (jogador === 'papel' && computador === 'pedra') ||
    (jogador === 'tesoura' && computador === 'papel')
  ) {
    resultado.textContent = "Você venceu! 🎉";
    resultado.style.color = "#00b894";
  } else {
    resultado.textContent = "Você perdeu! 😢";
    resultado.style.color = "#d63031";
  }
}

reiniciar.addEventListener('click', () => {
  escolhaTexto.innerHTML = "";
  resultado.textContent = "";
});
