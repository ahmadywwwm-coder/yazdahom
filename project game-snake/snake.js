const gameCanvas = document.getElementById("game-Canvas");
const ctx = gameCanvas.getContext("2d");
const playStart = document.querySelector(".start-play");
const playStartBtn = playStart.querySelector(".send");
let snake = [
  { x: 150, y: 150 },
  { x: 140, y: 150 },
  { x: 130, y: 150 },
  { x: 120, y: 150 },
  { x: 110, y: 150 },
  { x: 100, y: 150 },
];

//Snake food storage
let foodX, foodY;
let dX, dY;

// Save Snake Location
dX = 10;
dY = 0;

// Save Level Score
let score = 0;
let gameTimer = null;
let savepointHistory = [];

let changeDirection = false;

function resetGame() {
  if (gameTimer !== null) {
    clearInterval(gameTimer);
    gameTimer = null;
  }
  snake = [
    { x: 150, y: 150 },
    { x: 140, y: 150 },
    { x: 130, y: 150 },
    { x: 120, y: 150 },
    { x: 110, y: 150 },
    { x: 100, y: 150 },
  ];

  dX = 10;
  dY = 0;

  changeDirection = false;
  score = 0;

  document.getElementById("score").textContent = score;

  clearCanvas();
  createFood();
  drawFood();
  snakeMove();

  startGame();
}

function startGame() {
  if (gameTimer !== null) return;

  gameTimer = setInterval(() => {
    if (gameover()) {
      let listHistory = document.createElement("li");
      listHistory.textContent = `امتیاز مرحله : ${score}`;
      document.getElementById("save-history").append(listHistory);

      savepointHistory.unshift(score);
      const maxpoint = Math.max(...savepointHistory);
      document.getElementById("Max-point").textContent =
        `رکورد شما : ${maxpoint}`;
      playStart.classList.add("visible");
      clearInterval(gameTimer);
      gameTimer = null;
      return true;
    }
    changeDirection = false;
    clearCanvas();
    advanceSnake();
    drawFood();
    snakeMove();
  }, 100);
}
window.addEventListener("load", () => {
  playStart.classList.add("visible");
});
playStartBtn.addEventListener("click", function () {
  resetGame();
  playStart.classList.remove("visible");
});

function gameover() {
  for (let i = 1; i < snake.length; i++) {
    if (snake[0].x === snake[i].x && snake[0].y === snake[i].y) {
      return true;
    }
  }
  const leftwalk = snake[0].x < 0;
  const rightwalk = snake[0].x > gameCanvas.width - 10;
  const hitTopwalk = snake[0].y < 0;
  const hitdownwalk = snake[0].y > gameCanvas.height - 10;
  return leftwalk || rightwalk || hitTopwalk || hitdownwalk;
}
function clearCanvas() {
  ctx.fillStyle = "white";

  ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  ctx.strokeRect(0, 0, gameCanvas.width, gameCanvas.height);
}

function snakeMove() {
  snake.forEach(snakeadd);
}
function snakeadd(snakeBar) {
  ctx.fillStyle = "red";
  ctx.fillRect(snakeBar.x, snakeBar.y, 10, 10);
  ctx.strokeRect(snakeBar.x, snakeBar.y, 10, 10);
}

function randomNumber(min, max) {
  return Math.round((Math.random() * (max - min) + min) / 10) * 10;
}

function createFood() {
  do {
    foodX = randomNumber(0, gameCanvas.width - 10);
    foodY = randomNumber(0, gameCanvas.height - 10);
  } while (
    snake.some((snakePart) => snakePart.x === foodX && snakePart.y === foodY)
  );
}

function advanceSnake() {
  const snakeMovement = { x: snake[0].x + dX, y: snake[0].y + dY };
  snake.unshift(snakeMovement);
  if (snakeMovement.x === foodX && snakeMovement.y === foodY) {
    score += 10;
    document.getElementById("score").textContent = score;
    createFood();
  } else {
    snake.pop();
  }
}

function drawFood() {
  ctx.fillStyle = "darkgreen";
  ctx.fillRect(foodX, foodY, 10, 10);
  ctx.strokeRect(foodX, foodY, 10, 10);
}

window.addEventListener("keydown", function (event) {
  if (changeDirection) return;

  const RIGHT = "ArrowRight";
  const LEFT_KEY = "ArrowLeft";
  const UP_KEY = "ArrowUp";
  const DOWN_KEY = "ArrowDown";

  const RIGHT_D = "KeyD";
  const LEFT_KEY_A = "KeyA";
  const UP_KEY_W = "KeyW";
  const DOWN_KEY_S = "KeyS";

  const keyPressed = event.code;
  if ((keyPressed === LEFT_KEY || keyPressed === LEFT_KEY_A) && dX !== 10) {
    changeDirection = true;
    dX = -10;
    dY = 0;
  }
  if ((keyPressed === RIGHT || keyPressed === RIGHT_D) && dX !== -10) {
    changeDirection = true;
    dX = 10;
    dY = 0;
  }
  if ((keyPressed === UP_KEY || keyPressed === UP_KEY_W) && dY !== 10) {
    changeDirection = true;
    dX = 0;
    dY = -10;
  }
  if ((keyPressed === DOWN_KEY || keyPressed === DOWN_KEY_S) && dY !== -10) {
    changeDirection = true;
    dX = 0;
    dY = 10;
  }
});
