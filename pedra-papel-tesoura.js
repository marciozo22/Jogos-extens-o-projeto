const opcoes = document.querySelectorAll('.opcao');
const mensagem = document.getElementById('mensagem');
const placarEl = document.getElementById('placar');
const reiniciar = document.getElementById('reiniciar');

let placar = { jogador: 0, computador: 0 };

function escolherComputador() {
  const escolhas = ['pedra', 'papel', 'tesoura'];
  return escolhas[Math.floor(Math.random() * escolhas.length)];
}

function jogar(jogadaJogador) {
  const jogadaComp = escolherComputador();
  let resultado = '';

  if (jogadaJogador === jogadaComp) {
    resultado = 'Empate!';
  } else if (
    (jogadaJogador === 'pedra' && jogadaComp === 'tesoura') ||
    (jogadaJogador === 'papel' && jogadaComp === 'pedra') ||
    (jogadaJogador === 'tesoura' && jogadaComp === 'papel')
  ) {
    resultado = 'Você venceu!';
    placar.jogador++;
  } else {
    resultado = 'Computador venceu!';
    placar.computador++;
  }

  mensagem.textContent = `Você jogou ${jogadaJogador.toUpperCase()}, Computador jogou ${jogadaComp.toUpperCase()}. ${resultado}`;
  placarEl.textContent = `Você: ${placar.jogador} | Computador: ${placar.computador}`;
}

opcoes.forEach(botao => {
  botao.addEventListener('click', () => jogar(botao.dataset.jogada));
});

reiniciar.addEventListener('click', () => {
  placar.jogador = 0;
  placar.computador = 0;
  placarEl.textContent = `Você: 0 | Computador: 0`;
  mensagem.textContent = 'Faça sua jogada!';
});
