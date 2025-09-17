const tabuleiro = document.getElementById('tabuleiro');
const celulas = document.querySelectorAll('.celula');
const mensagem = document.getElementById('mensagem');
const reiniciar = document.getElementById('reiniciar');
const modoRadio = document.getElementsByName('modo');

let tab = Array(9).fill('');
let jogador = 'X';
let modo = 'pvp';
let jogoAtivo = true;

function atualizarModo() {
  modo = Array.from(modoRadio).find(r => r.checked).value;
}

modoRadio.forEach(radio => radio.addEventListener('change', atualizarModo));

function checarVitoria(tab) {
  const vitorias = [
    [0,1,2],[3,4,5],[6,7,8], // linhas
    [0,3,6],[1,4,7],[2,5,8], // colunas
    [0,4,8],[2,4,6]          // diagonais
  ];
  for (const [a,b,c] of vitorias) {
    if (tab[a] && tab[a] === tab[b] && tab[a] === tab[c]) return tab[a];
  }
  return tab.includes('') ? null : 'Empate';
}

function atualizarTabuleiro() {
  celulas.forEach((cel, i) => cel.textContent = tab[i]);
}

function iaJogar() {
  // Tenta ganhar ou bloquear
  for (let i = 0; i < 9; i++) {
    if (!tab[i]) {
      tab[i] = 'O';
      if (checarVitoria(tab) === 'O') return;
      tab[i] = '';
    }
  }
  for (let i = 0; i < 9; i++) {
    if (!tab[i]) {
      tab[i] = 'X';
      if (checarVitoria(tab) === 'X') {
        tab[i] = 'O';
        return;
      }
      tab[i] = '';
    }
  }
  // Senão, escolhe aleatória
  const vazias = tab.map((v, i) => v === '' ? i : null).filter(v => v !== null);
  const escolha = vazias[Math.floor(Math.random() * vazias.length)];
  tab[escolha] = 'O';
}

function jogar(i) {
  if (!jogoAtivo || tab[i]) return;
  tab[i] = jogador;
  atualizarTabuleiro();
  const resultado = checarVitoria(tab);
  if (resultado) {
    mensagem.textContent = resultado === 'Empate' ? 'Empate!' : `Jogador ${resultado} venceu!`;
    jogoAtivo = false;
    return;
  }
  jogador = jogador === 'X' ? 'O' : 'X';
  if (modo === 'pvc' && jogador === 'O' && jogoAtivo) {
    iaJogar();
    atualizarTabuleiro();
    const resultadoIA = checarVitoria(tab);
    if (resultadoIA) {
      mensagem.textContent = resultadoIA === 'Empate' ? 'Empate!' : `Jogador ${resultadoIA} venceu!`;
      jogoAtivo = false;
      return;
    }
    jogador = 'X';
  }
}

celulas.forEach((cel, i) => cel.addEventListener('click', () => jogar(i)));

reiniciar.addEventListener('click', () => {
  tab = Array(9).fill('');
  jogador = 'X';
  jogoAtivo = true;
  mensagem.textContent = '';
  atualizarTabuleiro();
});
