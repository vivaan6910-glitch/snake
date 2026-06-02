const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let velocity = { x: 0, y: 0 };
let apple = { x: 15, y: 8 };
let score = 0;
let highScore = 0;
let running = false;
let gameLoopId = null;
let speed = 8;

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  velocity = { x: 0, y: 0 };
  apple = randomPosition();
  score = 0;
  speed = 8;
  updateScore();
  draw();
}

function startGame() {
  if (running) return;
  running = true;
  gameLoopId = setInterval(gameLoop, 1000 / speed);
}

function pauseGame() {
  running = false;
  clearInterval(gameLoopId);
}

function gameLoop() {
  update();
  draw();
}

function update() {
  if (velocity.x === 0 && velocity.y === 0) return;

  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount || snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    pauseGame();
    alert('Game Over! Your score: ' + score);
    resetGame();
    return;
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score += 1;
    if (score > highScore) {
      highScore = score;
    }
    apple = randomPosition();
    speed = Math.min(15, 8 + Math.floor(score / 3));
    clearInterval(gameLoopId);
    if (running) gameLoopId = setInterval(gameLoop, 1000 / speed);
  } else {
    snake.pop();
  }

  updateScore();
}

function randomPosition() {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  } while (snake.some(segment => segment.x === position.x && segment.y === position.y));
  return position;
}

function draw() {
  context.fillStyle = '#0d1021';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = '#4d8afb';
  snake.forEach((segment, index) => {
    context.fillStyle = index === 0 ? '#e0e7ff' : '#4d8afb';
    context.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 1, gridSize - 1);
  });

  context.fillStyle = '#f66';
  context.fillRect(apple.x * gridSize, apple.y * gridSize, gridSize - 1, gridSize - 1);
}

function updateScore() {
  scoreEl.textContent = score;
  highScoreEl.textContent = highScore;
}

window.addEventListener('keydown', event => {
  switch (event.key) {
    case 'ArrowUp':
      if (velocity.y === 1) break;
      velocity = { x: 0, y: -1 };
      break;
    case 'ArrowDown':
      if (velocity.y === -1) break;
      velocity = { x: 0, y: 1 };
      break;
    case 'ArrowLeft':
      if (velocity.x === 1) break;
      velocity = { x: -1, y: 0 };
      break;
    case 'ArrowRight':
      if (velocity.x === -1) break;
      velocity = { x: 1, y: 0 };
      break;
  }
});

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
resetBtn.addEventListener('click', () => {
  pauseGame();
  resetGame();
});

resetGame();
