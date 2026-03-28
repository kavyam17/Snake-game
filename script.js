const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gridSize = 20; 
const canvasSize = 600;
let snake = [{x: 10, y: 10}];
let direction = {x: 0, y: 0};
let food = {};
let gameInterval;
let speed = 200;
let score = 0;
let highscore = localStorage.getItem("snakeHighscore") || 0;
let gameRunning = false;

document.getElementById("highscore").innerText = highscore;

function placeFood() {
    food.x = Math.floor(Math.random() * (canvasSize / gridSize));
    food.y = Math.floor(Math.random() * (canvasSize / gridSize));

    snake.forEach(segment => {
        if (segment.x === food.x && segment.y === food.y) {
            placeFood();
        }
    });
}

function startGame(level, btn) {
    document.querySelectorAll(".level button").forEach(b => {
        b.style.background = "transparent";
        b.style.color = "white";
    });

    // New attractive gradient color for clicked button
    btn.style.background = "linear-gradient(45deg, #ff6ec4, #7873f5)";
    btn.style.color = "white";

    switch(level) {
        case 'easy': speed = 500; break;
        case 'medium': speed = 350; break;
        case 'hard': speed = 200; break;
    }

    if (gameInterval) clearInterval(gameInterval);
    snake = [{x: 10, y: 10}];
    direction = {x: 1, y: 0};
    score = 0;
    document.getElementById("score").innerText = score;
    placeFood();
    gameRunning = true;
    gameInterval = setInterval(gameLoop, speed);
}

function gameLoop() {
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};

    if (head.x < 0 || head.x >= canvasSize / gridSize || head.y < 0 || head.y >= canvasSize / gridSize) {
        gameOver();
        return;
    }

    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        document.getElementById("score").innerText = score;
        if (score > highscore) {
            highscore = score;
            localStorage.setItem("snakeHighscore", highscore);
            document.getElementById("highscore").innerText = highscore;
        }
        placeFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    ctx.fillStyle = "#ff3c38"; 
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    ctx.fillStyle = "#00ffea";
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
        ctx.strokeStyle = "#111";
        ctx.strokeRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

window.addEventListener("keydown", e => {
    if (!gameRunning) return;
    switch(e.key) {
        case "ArrowUp": if (direction.y === 0) direction = {x: 0, y: -1}; break;
        case "ArrowDown": if (direction.y === 0) direction = {x: 0, y: 1}; break;
        case "ArrowLeft": if (direction.x === 0) direction = {x: -1, y: 0}; break;
        case "ArrowRight": if (direction.x === 0) direction = {x: 1, y: 0}; break;
    }
});

function restartGame(btn) {
    if (gameInterval) clearInterval(gameInterval);
    snake = [{x: 10, y: 10}];
    direction = {x: 0, y: 0};
    score = 0;
    document.getElementById("score").innerText = score;
    ctx.clearRect(0, 0, canvasSize, canvasSize);
    gameRunning = false;

    document.querySelectorAll(".level button").forEach(b => {
        b.style.background = "transparent";
        b.style.color = "white";
    });
}

function gameOver() {
    clearInterval(gameInterval);
    gameRunning = false;
    alert("Game Over! Your score: " + score);
}
