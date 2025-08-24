/* global io */

const socket = io();

// Seleciona os novos elementos
const centerCircle = document.getElementById('center-circle');
const controlText = document.getElementById('control-text');
const colorBtns = document.querySelectorAll('.color-btn');
const scoreDisplay = document.getElementById('score');
const playerTurnDisplay = document.getElementById('player-turn');

// Adiciona o evento de clique ao CÍRCULO CENTRAL
centerCircle.addEventListener('click', () => {
  socket.emit('startGame');
  scoreDisplay.innerText = 'Pontuação: 0';
  playerTurnDisplay.innerText = '';
  controlText.innerText = ''; // Esconde o texto "Iniciar" durante o jogo
  centerCircle.style.pointerEvents = 'none'; // Desabilita o botão após iniciar
});

colorBtns.forEach(btn => {
  btn.addEventListener('click', (event) => {
    const color = event.target.id;
    socket.emit('playerClick', color);
    lightUp(color);
  });
});

socket.on('playSequence', (sequence) => {
  disablePlayerInput();
  playerTurnDisplay.innerText = '';
  
  const sequenceToDisplay = [...sequence]; 
  
  let i = 0;
  const interval = setInterval(() => {
    lightUp(sequenceToDisplay[i]);
    i++;
    if (i >= sequenceToDisplay.length) {
      clearInterval(interval);
      enablePlayerInput();
      playerTurnDisplay.innerText = 'Sua vez!';
    }
  }, 800);
});

socket.on('gameOver', (data) => {
  const finalScore = data.score > 0 ? data.score - 1 : 0;
  alert(`Fim de Jogo! Sua pontuação final foi: ${finalScore}`);
  scoreDisplay.innerText = `Pontuação Final: ${finalScore}`;
  playerTurnDisplay.innerText = 'Fim de Jogo!';
  disablePlayerInput();
  
  // Reabilita o botão central para reiniciar
  controlText.innerText = 'Reiniciar';
  centerCircle.style.pointerEvents = 'auto';
});

function lightUp(color) {
  const btn = document.getElementById(color);
  btn.classList.add('lit');
  setTimeout(() => {
    btn.classList.remove('lit');
  }, 300);
}

function disablePlayerInput() {
  document.getElementById('game-board').classList.add('disabled');
}

function enablePlayerInput() {
  document.getElementById('game-board').classList.remove('disabled');
}