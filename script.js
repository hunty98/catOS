const itMessage = [
    "Пинг успешен: 0% потерь тепла. Твоя улыбка компилируется без единого ворнинга!",
    "Ошибка 404: Грустное настроение не найдено на сервере. Рекомендую чай с печеньем!",
    "Подключение через хвост RG-45 стабильно! Скорость передачи заботы: 1000 Мбит/с.",
    "Патч дня: +100 к твоей уверенности, фикс усталости, оптимизация пушистости кота.",
    "Commit: 'Ты со всем справишься сегодня'. Ветка: 'main'. Уверенно мерджим в прод!",
    "Твой внутренний файрвол успешно заблокировал весь токсичный трафик и стресс. Ты умничка!",
    "Внимание: обнаружен дефицит обнимашек! Срочно запусти протокол отдыха.",
    "Статус системы: процессор твоего обаяния разогнан на максимум. Никакого перегрева!",
    "Резервная копия твоих сил успешно восстановлена. Этот день будет классным!",
    "Запрос: GET /hug HTTP/1.1 - Ответ: 200 OK! Держи порцию виртуальных обнимашек!"
];

const messageEl = document.getElementById("daily-message");
const dateEl = document.getElementById("current-date");
const pingBtn = document.getElementById("ping-btn");
const randomBtn = document.getElementById("random-btn");
const pingArea = document.getElementById("ping-area");
const progressFill = document.getElementById("progress-bar-fill");
const trayClock = document.getElementById("tray-clock");
const closeBtn = document.getElementById("close-btn");
const mainWindow = document.getElementById("main-window");
const desktopIcon = document.getElementById("open-window-icon");


const now = new Date();
dateEl.innerText = now.toLocaleDateString("ru-RU", {day: "numeric", month: "long"});

function getDayOfYear() {
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000*60*60*24;
    return Math.floor(diff/oneDay);
}

const todayIndex = getDayOfYear()%itMessage.length;
messageEl.innerText = itMessage[todayIndex];

pingBtn.addEventListener("click", () => {
    pingArea.style.display = "block";
    progressFill.style.width = "0%";
    pingBtn.disabled = true;

    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        progressFill.style.width = progress + "%";

        if (progress >=100) {
            clearInterval(interval);
            setTimeout(() => {
                pingArea.style.display = "none";
                pingBtn.disabled = false;
                showRetroAlert("Проверка связи CatOS", "Кот ответил: Мурр! Пинг 1ms, связь отличная, ты супер!");
            }, 300);
        }
    }, 60);
});

randomBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * itMessage.length);
    messageEl.innerText = itMessage[randomIndex];
});

function updateClock() {
    const time = new Date();
    trayClock.innerText = time.toLocaleTimeString("ru-RU", {hour: "2-digit", minute: "2-digit"});
}
setInterval(updateClock, 1000);
updateClock();

closeBtn.addEventListener("click", () => {
    mainWindow.style.display = "none";
});

desktopIcon.addEventListener("click", () => {
    mainWindow.style.display = "block";
});

const startBtn = document.querySelector('.start-button');

if (startBtn) {
    startBtn.addEventListener("click", () => {
        showRetroAlert("О системе CatOS v1.0", "Система работает стабильно. Котик спит на клавиатуре и передает привет!");
    });
}

const maximizeBtn = document.querySelector('button[aria-label="Maximize"]');

if (maximizeBtn && mainWindow) {
    maximizeBtn.addEventListener("click", () => {
        mainWindow.classList.toggle("fullscreen");
    });
}

const minimizedBtn = document.querySelector('.title-bar-controls button[aria-ladel="Minimize"]') || document.querySelector('.title-bar-controls button:first-child');

const minimizedTaskbarBtn = document.getElementById("minimized-window-btn");

if (minimizedBtn && mainWindow && minimizedTaskbarBtn) {
    minimizedBtn.addEventListener("click", () => {
        mainWindow.style.display = "none";
        minimizedTaskbarBtn.style.display = "inline-flex";
    });
}

if (minimizedTaskbarBtn && mainWindow) {
    minimizedTaskbarBtn.addEventListener("click", () => {
        mainWindow.style.display = "block";
        minimizedTaskbarBtn.style.display = "none";
    });
}

const virusIcon = document.getElementById("virus-icon");
const purrrWindow = document.getElementById("purrr-window");
const purrrClose = document.getElementById("purrr-close");
const btnCatYes = document.getElementById("btn-cat-yes");
const btnCatNo = document.getElementById("btn-cat-no");

const brokenCat = document.getElementById("broken-cat");
const errorWindow = document.getElementById("error-window");
const pressFWindow = document.getElementById("press-f-window");
const bsodScreen = document.getElementById("bsod-screen");

virusIcon.addEventListener("click", () => {
    purrrWindow.style.display = "block";
});

purrrClose.addEventListener("click", () => {
    purrrWindow.style.display = "none";
});

btnCatYes.addEventListener("click", () => {
    purrrWindow.style.display = "none";
    brokenCat.style.display = "block";
    errorWindow.style.display = "block";
    pressFWindow.style.display = "block";
});

btnCatNo.addEventListener("click", () => {
    bsodScreen.style.display = "block";
});

function openGamesWindow() {
    const win = document.getElementById("games-window");
    win.style.display = 'block';
}
function closeGamesWindow() {
    const win = document.getElementById("games-window");
    win.style.display = 'none';
}

let snakeGameInterval;
let snakeX, snakeY, snake, food, d, score;
let canvas;
let ctx;
let gameStarted = false;
let gameOver = false;
let box = 15;
function openGamesWindow() {
    document.getElementById('games-window').style.display = 'block';
}
function closeGamesWindow() {
    document.getElementById('games-window').style.display = 'none';
    if (snakeGameInterval) clearInterval(snakeGameInterval);
}
function backToMenu() {
    if (snakeGameInterval) clearInterval(snakeGameInterval);
    if (runnerAnimationId) cancelAnimationFrame(runnerAnimationId);
    if (typeof shooterAnimId !== 'undefined') cancelAnimationFrame(shooterAnimId);
    isRunnerRunning = false;
    shooterRunning = false;
    gameStarted = false;
    document.getElementById('game-container').style.display = 'none';
    const runnerCont = document.getElementById('runner-container');
    if (runnerCont) runnerCont.style.display = "none";
    const shooterCont = document.getElementById('shooter-container');
    if (shooterCont) shooterCont.style.display = "none";
    document.querySelector('.arcade-menu').style.display = 'block';
}
function initPythonGame() {
    document.querySelector('.arcade-menu').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    resetSnakeGame();
}    
function resetSnakeGame() {
    if (snakeGameInterval) {
        clearInterval(snakeGameInterval);
        snakeGameInterval = null;
    }
    gameStarted = false;
    gameOver = false;
    score = 0;
    document.getElementById('snake-score').innerText = score;
    document.getElementById('snake-status').innerText = "Нажмите стрелку или старт";
    document.getElementById('snake-status').style.color = "#000080";
    d = "RIGHT";
    snake = [{x: 10*box, y: 10*box}];
    food = {
        x: Math.floor(Math.random()*19)*box,
        y: Math.floor(Math.random()*19)*box
    };
        if (typeof drawInitial === "function") {
            drawInitial();
        }
        if (document.activeElement) {
            document.activeElement.blur();
        }
        document.addEventListener('keydown', handleSnakeKey);
}
function startSnakeGame() {
    if (gameStarted) return;
    if(gameOver) {
        resetSnakeGame();
    }
    gameStarted = true;
    gameOver = false;
    document.getElementById('snake-status').innerText = "Игра идет!";
    document.getElementById('snake-status').style.color = "#008000";
    if (snakeGameInterval) clearInterval(snakeGameInterval);
    snakeGameInterval = setInterval(draw,220);
}
function handleSnakeKey(event) {
    console.log("Нажата клавиша:", event.code);
    const runnerCont = document.getElementById('runner-container');
    const isRunnerOpen = runnerCont && window.getComputedStyle(runnerCont).display !== 'none';
    if (isRunnerOpen) {
        if (event.code === "Space" || event.keyCode === 32 || event.keyCode === 38) {
            event.preventDefault();
            if (!isRunnerRunning) {
                startRunnerGame();
            }
            catJump();
        }
        return;
    }
    if ([37,38,39,40].includes(event.keyCode)) {
        event.preventDefault();
        if (!gameStarted) {
            startSnakeGame();
        }
        if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
        else if (event.keyCode == 38 && d != "DOWN") d = "UP";
        else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
        else if (event.keyCode == 40 && d != "UP") d = "DOWN";
    }
    if (document.activeElement) {
        document.activeElement.blur();
    }
}
function changeDirection(newDir) {
    if(typeof gameStarted !== 'undefined' && !gameStarted) {
        startSnakeGame();
    }
    if(newDir === 'UP' && d!== 'DOWN') d= 'UP';
    else if(newDir === 'DOWN' && d!== 'UP') d= 'DOWN';
    else if(newDir === 'LEFT' && d!== 'RIGHT') d= 'LEFT';
    else if(newDir === 'RIGHT' && d!== 'LEFT') d= 'RIGHT';
}
function drawInitial() {
    canvas = document.getElementById('snakeCanvas');
    ctx = canvas.getContext('2d');
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);
    for (let i=0; i<snake.length; i++) {
        ctx.fillStyle = (i==0)?"orange":"green";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }    
}
function draw() {
    if (!snake || snake.length === 0) {
        return;
    }
    canvas = document.getElementById('snakeCanvas');
    ctx = canvas.getContext('2d');
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);
    for (let i=0; i<snake.length; i++) {
        ctx.fillStyle = (i==0)?"orange":"green";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        document.getElementById('snake-score').innerText = score;
        food = {
            x: Math.floor(Math.random()*19)*box,
            y: Math.floor(Math.random()*19)*box
        };
    } else {
        snake.pop();
    }
    let newHead = {x: snakeX, y: snakeY};
    if (snakeX<0 || snakeX>= canvas.width || snakeY<0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(snakeGameInterval);
        gameStarted = false;
        gameOver = true;
        document.getElementById('snake-status').innerText = "⚠ БУХ! Питон догнал кота!";
        document.getElementById('snake-status').style.color = "red";
        return;
    }
    snake.unshift(newHead);
}
function collision(head, array) {
    for (let i=1; i<array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) return true;
        }
        return false;
}

let runnerCanvas, runnerCtx;
let runnerAnimationId = null;
let isRunnerRunning = false;
let runnerGameOver = false;
let runnerScore = 0;
let runnerFrame = 0;
const cat = {
    x: 30,
    y: 105,
    width: 24,
    height: 24,
    vy: 0,
    gravity: 0.7,
    jumpPower: -11,
    isJumping: false
};
const catImg = new Image();
catImg.src = 'imagesC/catRun.png';
const bugImages = [
    new Image(),
    new Image(),
    new Image(),
    new Image()
];
bugImages[0].src = 'imagesC/v1.png';
bugImages[1].src = 'imagesC/v2.png';
bugImages[2].src = 'imagesC/v3.png';
bugImages[3].src = 'imagesC/v4.png';
const groundY = 130;
let obstacles = [];
function initRunnerGame() {
    document.querySelector('.arcade-menu').style.display = 'none';
    const snakeCont = document.getElementById('game-container');
    if (snakeCont) snakeCont.style.display = 'none';
    const runnerCont = document.getElementById('runner-container');
    runnerCont.style.display = 'block';
    runnerCanvas = document.getElementById('runnerCanvas');
    runnerCtx = runnerCanvas.getContext('2d');
    resetRunner();
    renderRunnerStatic();
}
function resetRunner() {
    runnerScore = 0;
    runnerFrame = 0;
    obstacles = [];
    cat.y = groundY - cat.height;
    cat.vy = 0;
    cat.isJumping = false;
    runnerGameOver = false;
    document.getElementById('runner-score').innerText = "0";
    document.getElementById('runner-status').innerText = "Нажми старт или пробел!";
    document.getElementById('runner-status').style.color = "#000000";
}
function startRunnerGame() {
    if (isRunnerRunning) return;
    if (runnerGameOver) resetRunner();
    isRunnerRunning = true;
    document.getElementById('runner-status').innerText = "Беги!";
    document.getElementById('runner-status').style.color = "#008000";
    if (runnerAnimationId) cancelAnimationFrame(runnerAnimationId);
    runnerLoop();
    if (document.activeElement) {
        document.activeElement.blur();
    }
    runnerCanvas.focus();
}
function catJump() {
    if (!cat.isJumping && isRunnerRunning) {
        cat.vy = cat.jumpPower;
        cat.isJumping = true;
    }
}
function runnerLoop() {
    if (!isRunnerRunning) return;
    runnerFrame++;
    runnerCtx.clearRect(0, 0, runnerCanvas.width, runnerCanvas.height);
    runnerCtx.strokeStyle = "#555";
    runnerCtx.lineWidth = 2;
    runnerCtx.beginPath();
    runnerCtx.moveTo(0, groundY);
    runnerCtx.lineTo(runnerCanvas.width, groundY);
    runnerCtx.stroke();
    cat.vy += cat.gravity;
    cat.y += cat.vy;
    if (cat.y >= groundY - cat.height) {
        cat.y = groundY - cat.height;
        cat.vy = 0;
        cat.isJumping = false;
    }
    runnerCtx.drawImage(catImg, cat.x, cat.y, cat.width, cat.height);
    if (runnerFrame % 75 === 0 && Math.random()>0.2) {
        const randomBugImg = bugImages[Math.floor(Math.random()*bugImages.length)];
        obstacles.push({
            x: runnerCanvas.width,
            y: groundY - 18,
            width: 18,
            height: 18,
            image: randomBugImg,
            speed: 4 +Math.min(Math.floor(runnerScore/100), 5)
        });
    }
    for (let i=obstacles.length-1; i>=0; i--) {
        let obs = obstacles[i];
        obs.x -= obs.speed;
        runnerCtx.drawImage(obs.image, obs.x, obs.y, obs.width, obs.height);
        if (
            cat.x + 18 > obs.x &&
            cat.x < obs.x + obs.width &&
            cat.y + cat.height > obs.y - obs.height + 4
        ) {
            endRunnerGame();
            return;
        }
        if (obs.x <-30) {
            obstacles.splice(i, 1);
            runnerScore += 10;
            document.getElementById('runner-score').innerText = runnerScore;
        }
    }
    runnerAnimationId = requestAnimationFrame(runnerLoop);
}
function endRunnerGame() {
    isRunnerRunning = false;
    runnerGameOver = true;
    cancelAnimationFrame(runnerAnimationId);
    document.getElementById('runner-status').innerText = "Пойман баг!";
    document.getElementById('runner-status').style.color = "#ff0000";
    runnerCtx.font = "24px sans-serif";
    runnerCtx.fillText("💥", cat.x +5, cat.y +10);
}
function renderRunnerStatic() {
    runnerCtx.clearRect(0, 0, runnerCanvas.width, runnerCanvas.height);
    runnerCtx.strokeStyle = "#555";
    runnerCtx.beginPath();
    runnerCtx.moveTo(0, groundY);
    runnerCtx.lineTo(runnerCanvas.width, groundY);
    runnerCtx.stroke();
    runnerCtx.drawImage(catImg, cat.x, groundY - cat.height, cat.width, cat.height);
}
function handleRunnerJump() {
    if(typeof isRunnerRunning !== 'undefined' && !isRunnerRunning) {
        startRunnerGame();
        return;
    }
    if(typeof catJump === 'function') {
        catJump();
    }
}
document.addEventListener('keydown', handleSnakeKey);

let shooterCanvas, shooterCtx;
let isShooterRunning = false;
let shooterGameOver = false;
let shooterScore = 0;
let shooterFrame = 0;
let ship = {
    x: 130,
    y: 240,
    width: 32,
    height: 32
};
let bullets = [];
let bugs = [];
const shipImg = new Image();
shipImg.src = "imagesC/ship.png";
const bugImgs = [
    new Image(),
    new Image()
];
bugImgs[0].src = "imagesC/v5.png"; 
bugImgs[1].src = "imagesC/v6.png";
function initShooterGame() {
    document.querySelector('.arcade-menu').style.display = 'none';
    const shooterCont = document.getElementById('shooter-container');
    if(shooterCont) shooterCont.style.display = 'block';
    shooterCanvas = document.getElementById('shooterCanvas');
    shooterCtx = shooterCanvas.getContext('2d');
    resetShooterGame();
    renderShooterStatic();
}
function resetShooterGame() {
    shooterScore = 0;
    shooterFrame = 0;
    bullets = [];
    bugs = [];
    ship.x = shooterCanvas.width/2-ship.width/2;
    ship.y = shooterCanvas.height-45;
    isShooterRunning = false;
    shooterGameOver = false;
    document.getElementById('shooter-score').innerText = '0';
    document.getElementById('shooter-status').innerText = 'Нажми старт или стрелки/пробел!';
}
function startShooterGame() {
    if(isShooterRunning) return;
    if(shooterGameOver) resetShooterGame();
    isShooterRunning = true;
    document.getElementById('shooter-status').innerText = 'Дебаг запущен!';
    document.getElementById('shooter-status').style.color = '#008000';
    isShooterRunning = true;
    shooterLoop();
}
function shooterLoop() {
    if(!isShooterRunning) return;
    shooterFrame++;
    shooterCtx.clearRect(0,0,shooterCanvas.width,shooterCanvas.height);
    const shipSpeed = 5;
    if(keys.ArrowLeft) ship.x -= shipSpeed;
    if(keys.ArrowRight) ship.x += shipSpeed;
    if(ship.x<0) ship.x=0;
    if(ship.x>shooterCanvas.width-ship.width) {
        ship.x = shooterCanvas.width-ship.width;
    }
    shooterCtx.drawImage(shipImg, ship.x, ship.y, ship.width, ship.height);
    if(shooterFrame%70 === 0) {
        let randomBug = bugImgs[Math.floor(Math.random()*bugImgs.length)];
        bugs.push({
            x: Math.random()*(shooterCanvas.width-24),
            y: -24,
            width: 24,
            height: 24,
            speed: 1+Math.random()*1.5,
            img: randomBug
        });
    }
    for(let i=bullets.length-1; i>=0; i--) {
        let b=bullets[i];
        b.y -= 7;
        shooterCtx.fillStyle = '#00ffcc';
        shooterCtx.fillRect(b.x, b.y, b.width, b.height);
        if(b.y<0) {
            bullets.splice(i,1);
        }
    }
    for(let i=bugs.length-1; i>=0; i--) {
        let bg = bugs[i];
        bg.y += bg.speed;
        shooterCtx.drawImage(bg.img, bg.x, bg.y, bg.width, bg.height);
        for(let j = bullets.length-1; j>=0; j--) {
            let b = bullets[j];
            if(b&&bg&&
                b.x<bg.x+bg.width &&
                b.x+b.width>bg.x &&
                b.y<bg.y+bg.height &&
                b.y+b.height>bg.y) {
                    bullets.splice(j,1);
                    bugs.splice(i,1);
                    shooterScore += 10;
                    document.getElementById('shooter-score').innerText = shooterScore;
                    break;
                }
        }
        if(bg && bg.y>shooterCanvas.height) {
            endShooterGame();
            return;
        }
    }
    requestAnimationFrame(shooterLoop);
}
function endShooterGame() {
    isShooterRunning = false;
    shooterGameOver = true;
    document.getElementById('shooter-status').innerText = 'Баги захватили память!';
    document.getElementById('shooter-status').style.color = "red";
}
function handleShooterFire() {
    if(typeof isShooterRunning !== 'undefined' && !isShooterRunning) {
        startShooterGame();
        return;
    }
    if(typeof bullets !== 'undefined' && typeof ship !== 'undefined') {
        bullets.push({
            x: ship.x+ship.width/2-2,
            y: ship.y,
            width: 4,
            height: 10
        });
    }
}
function startShooterMove(direction) {
    if(typeof isShooterRunning !== 'undefined' && !isShooterRunning) {
        startShooterGame();
        return;
    }
    if(direction === 'LEFT') {
        keys.ArrowLeft = true;
        keys.ArrowRight = false;
    } else if(direction === 'RIGHT') {
        keys.ArrowRight = true;
        keys.ArrowLeft = false;
    }
}
function stopShooterMove(direction) {
    if(direction === 'LEFT') {
        keys.ArrowLeft = false;
    } else if(direction === 'RIGHT') {
        keys.ArrowRight = false;
    }
}
function renderShooterStatic() {
    shooterCtx.clearRect(0,0,shooterCanvas.width, shooterCanvas.height);
    shooterCtx.drawImage(shipImg, ship.x, ship.y, ship.width, ship.height);
}
let keys = {
    ArrowLeft: false,
    ArrowRight: false
};
window.addEventListener('keydown', (e)=> {
    if(!isShooterRunning && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === ' ')) {
        startShooterGame();
    }
    if(e.key === 'ArrowLeft') keys.ArrowLeft = true;
    if(e.key === 'ArrowRight') keys.ArrowRight = true;
    if(isShooterRunning && e.key === ' ') {
        bullets.push({
            x: ship.x + ship.width/2-2,
            y: ship.y,
            width: 4,
            height: 10
        });
    }
});
window.addEventListener('keyup', (e)=> {
    if(e.key === 'ArrowLeft') keys.ArrowLeft = false;
    if(e.key === 'ArrowRight') keys.ArrowRight = false;
});

let catState = {
    energy: 80,
    hunger: 70,
    mood: 100,
    isSleeping: false,
    currentSkin: 'classic',
    skins: {
        classic: {awake: './imagesC/skin1.png', sleep: './imagesC/skin2.png'},
        program: {awake: './imagesC/skin_program1.png', sleep: './imagesC/skin_program2.png'},
        orange: {awake: './imagesC/skin_or1.png', sleep: './imagesC/skin_or2.png'},
        pickme: {awake: './imagesC/skin_pic1.png', sleep: './imagesC/skin_pic2.png'},
        coffeek: {awake: './imagesC/skin_coffee1.png', sleep: './imagesC/skin_coffee2.png'},
        newyear: {awake: './imagesC/skin_ng1.png', sleep: './imagesC/skin_ng2.png'}
    }
};
function openCatWindow() {
    const win = document.getElementById('cat-tamagotchi-window');
    if(win) {
        win.style.display = 'block';
        checkNightTime();
    }
}
function closeCatWindow() {
    const win = document.getElementById('cat-tamagotchi-window');
    if(win) win.style.display = 'none';
}
function updateCatUI() {
    const energyBar = document.getElementById('energy-bar');
    const hungerBar = document.getElementById('hunger-bar');
    const moodBar = document.getElementById('mood-bar');
    if(energyBar) energyBar.value = catState.energy;
    if(hungerBar) hungerBar.value = catState.hunger;
    if(moodBar) moodBar.value = catState.mood;
    const avatarEl = document.getElementById('pet-avatar');
    const sleepInd = document.getElementById('sleep-indicator');
    const skinData = catState.skins[catState.currentSkin];
    if(!avatarEl) return;
    if(catState.isSleeping) {
        if(sleepInd) sleepInd.style.display = 'block';
        renderAvatar(avatarEl, skinData.sleep);
    } else {
        if(sleepInd) sleepInd.style.display = 'none';
        renderAvatar(avatarEl, skinData.awake);
    }
}
function renderAvatar(container, source) {
    if(source.startsWith('http') || source.startsWith('./') || source.startsWith('/') || source.includes('.')) {
        container.innerHTML = `<img src = "${source}" style="max-height: 150px; max-width: 150px; object-fit: contain;" alt = "cat">`;
    } else {
        container.innerHTML = source;
    }
}
function checkNightTime() {
    const hours = new Date().getHours();
    const statusEl = document.getElementById('cat-status');
    if(hours>=23 || hours<7) {
        catState.isSleeping = true;
        if(statusEl) statusEl.innerText = "Статус: Ночь... Кот крепко спит";
    } else {
        if(catState.isSleeping && catState.energy>10) {
            catState.isSleeping = false;
            if(statusEl) statusEl.innerText = "Статус: Утро! Кот бодрствует";
        }
    }
    updateCatUI();
}
function feedCat() {
    const statusEl = document.getElementById('cat-status');
    if(catState.isSleeping) {
        if(statusEl) statusEl.innerText = "Тссс! Кот спит, нельзя его кормить";
        return;
    }
    catState.hunger = Math.min(100, catState.hunger + 15);
    catState.mood = Math.min(100, catState.mood + 5);
    if(statusEl) statusEl.innerText = "Статус: С аппетитом уплетает сэндвич";
    updateCatUI();
}
function coffeeCat() {
    const statusEl = document.getElementById('cat-status');
    if(catState.isSleeping) {
        if(statusEl) statusEl.innerText = "Тссс! Кот спит, не буди его кофеином";
        return;
    }
    catState.energy = Math.min(100, catState.energy + 25);
    catState.mood = Math.min(100, catState.mood + 10);
    if(statusEl) statusEl.innerText = "Статус: Напился кофе, кодирует со скоростью света";
    updateCatUI();
}
function petCat() {
    const statusEl = document.getElementById('cat-status');
    if(catState.isSleeping) {
        if(statusEl) statusEl.innerText = "Статус: Тссс! Кот спит, не тревожь его сон";
        return;
    }
    catState.mood = Math.min(100, catState.mood + 20);
    if(statusEl) statusEl.innerText = "Статус: Громко мурчит и трется о монитор";
    updateCatUI();
}
function changeSkin(skinName) {
    catState.currentSkin = skinName;
    const customInputs = document.getElementById('custom-skin-inputs');
    if(customInputs) {
        if(skinName === 'custom') {
            customInputs.style.display = 'block';
        } else {
            customInputs.style.display = 'none';
        }
    }
    updateCatUI();
}
window.addEventListener('DOMContentLoaded', ()=> {
    checkNightTime();
    setInterval(checkNightTime, 60000);
});
function openCatRoom() {
    const roomWindow = document.getElementById('cat-room-window');
    roomWindow.style.display = 'block';
}
function closeCatRoom() {
    const roomWindow = document.getElementById('cat-room-window');
    roomWindow.style.display = 'none';
}
function openComputerWindow() {
    document.getElementById('computer-window').style.display = 'block';
}
function closeComputerWindow() {
    document.getElementById('computer-window').style.display = 'none';
}
function openCactusWindow() {
    document.getElementById('cactus-window').style.display = 'block';
}
function closeCactusWindow() {
    document.getElementById('cactus-window').style.display = 'none';
}
function openBookWindow() {
    document.getElementById('bookshelf-window').style.display = 'block';
}
function closeBookshelfWindow() {
    document.getElementById('bookshelf-window').style.display = 'none';
}
function openMatrixTerminal() {
    document.getElementById('matrix-window').style.display = 'block';
}
function closeMatrixTerminal() {
    document.getElementById('matrix-window').style.display = 'none';
}

const playlist = [
    {
        title: "1. Do I Wanna Know?",
        src: "audio/track1.mp3",
        note: "[Пакет данных #1]: Пикнул порт, замигал линк. Этот трек такой плавный, будто мой хвост подключен к самому стабильному серверу в галактике!"
    },
    {
        title: "2. R U Mine?",
        src: "audio/track2.mp3",
        note: "[Пакет данных #2]: Внимание! При прослушивании этого трека нагрузка на мой процессор подскакивает до 100%. Ритм такой, будто кто-то брутфорсит пароль от заветной папки с рыбой."
    },
    {
        title: "3. Why'd You Only Call Me When You're High?",
        src: "audio/track3.mp3",
        note: "[Пакет данных #3]: Идеальный трек для ночного дебаггинга или залипания в монитор. Хвостик-коннектор подмигивает зеленым светом. Ночной кибер-вайб активирован."
    },
    {
        title: "4. Fluorescent Adolescent",
        src: "audio/track4.mp3",
        note: "[Пакет данных #4]: Распаковываю архивные ностальгические байты. Мой драйвер успешно обнавлен до последней версии. Замурчательный трек!"
    },
    {
        title: "5. Arabella",
        src: "audio/track5.mp3",
        note: "[Пакет данных]: Передача данных на максимальной скорости! Мой хвостик-шнур аж нагрелся от гитарных риффов. Абсолютный цифровой кайф."
    }
];
let currentTrackIndex = 0;
const audioElement = document.getElementById('audio-element');
const playBtn = document.getElementById('play-btn');
const catNote = document.getElementById('cat-dj-note');
const trackNameDisplay = document.getElementById('current-track-name');
const playlistContainer = document.getElementById('playlist-items');
function openMusicWindow() {
    document.getElementById('music-window').style.display = 'block';
    renderPlaylist();
    if(!audioElement.src && playlist.length>0) {
        loadTrack(0);
    }
}
function closeMusicWindow() {
    document.getElementById('music-window').style.display = 'none';
    audioElement.pause();
    playBtn.innerText = "▶ Играть";
}
function renderPlaylist() {
    playlistContainer.innerHTML = '';
    playlist.forEach((track, index)=> {
        let li = document.createElement('li');
        li.style.padding = '4px 6px';
        li.style.cursor = 'pointer';
        li.style.borderBottom = '1px dotted #ccc';
        li.innerText = track.title;
        if(index === currentTrackIndex) {
            li.style.fontWeight = 'bold';
            li.style.color = '#000080';
        }
        li.onclick = () => {
            loadTrack(index);
            playAudio();
        };
        playlistContainer.appendChild(li);
    });
}
function loadTrack(index) {
    currentTrackIndex = index;
    audioElement.src = playlist[index].src;
    catNote.innerText = playlist[index].note;
    trackNameDisplay.innerText = playlist[index].title;
    renderPlaylist();
}
function togglePlay() {
    if(audioElement.paused) {
        playAudio();
    } else {
        pauseAudio();
    }
}
function playAudio() {
    audioElement.play().then(()=> {
        playBtn.innerText = "⏸ Пауза";
    }).catch(e => {
        console.log("Ошибка воспроизведения (проверь, есть ли файл по пути):", e);
        catNote.innerText = "Мяу-пс! Кажется, аудиофайл потерялся в проводах. Проверь папирку с музыкой!";
    });
}
function pauseAudio() {
    audioElement.pause();
    playBtn.innerText = "▶ Играть";
}
function nextTrack() {
    currentTrackIndex = (currentTrackIndex+1)%playlist.length;
    loadTrack(currentTrackIndex);
    playAudio();
}
function prevTrack() {
    currentTrackIndex = (currentTrackIndex-1+playlist.length)%playlist.length;
    loadTrack(currentTrackIndex);
    playAudio();
}
audioElement.onended = () => {
    nextTrack();
};
function openTrashWindow() {
    document.getElementById('window-trash').style.display = 'block';
}
function closeTrashWindow(){
    document.getElementById('window-trash').style.display = 'none';
}

function switchTrashTab(tab) {
    const writePanel = document.getElementById('trash-panel-write');
    const drawPanel = document.getElementById('trash-panel-draw');
    const btnWrite = document.getElementById('tab-btn-write');
    const btnDraw = document.getElementById('tab-btn-draw');
    if(tab === 'write') {
        writePanel.style.display = 'block';
        drawPanel.style.display = 'none';
        btnWrite.style.background = '#dfdfdf';
        btnWrite.style.fontWeight = 'bold';
        btnDraw.style.background = '#c0c0c0';
        btnDraw.style.fontWeight = 'normal';
    } else {
        writePanel.style.display = 'none';
        drawPanel.style.display = 'block';
        btnWrite.style.background = '#c0c0c0';
        btnWrite.style.fontWeight = 'normal';
        btnDraw.style.background = '#dfdfdf';
        btnDraw.style.fontWeight = 'bold';
    }
}
const trashCanvas = document.getElementById('trash-canvas');
const trashCtx = trashCanvas.getContext('2d');
let isDrawing = false;
let brushColor = '#000000';
let brushSize = 2;
function clearTrashCanvas() {
    trashCtx.fillStyle = '#ffffff';
    trashCtx.fillRect(0,0,trashCanvas.width, trashCanvas.height);
}
setTimeout(clearTrashCanvas, 100);
function setTrashColor(color,size) {
    brushColor = color;
    brushSize = size;
}
function getCoords(e) {
    const rect = trashCanvas.getBoundingClientRect();
    const scaleX = trashCanvas.width/(rect.width || 1);
    const scaleY = trashCanvas.height/(rect.height || 1);
    if(e.offsetX !== undefined && e.offsetY !== undefined) {
        return {
            x: e.offsetX*scaleX,
            y: e.offsetY*scaleY
        };
    }
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || {clientX:0, clientY:0};
    return {
        x: (touch.clientX-rect.left)*scaleX,
        y: (touch.clientY-rect.top)*scaleY
    };
}
trashCanvas.onmousedown = (e) => {
    isDrawing = true;
    const pos = getCoords(e);
    trashCtx.beginPath();
    trashCtx.moveTo(pos.x, pos.y);
};
trashCanvas.onmousemove = (e) => {
    if(!isDrawing) return;
    const pos = getCoords(e);
    trashCtx.lineTo(pos.x, pos.y);
    trashCtx.strokeStyle = brushColor;
    trashCtx.lineWidth = brushSize;
    trashCtx.lineCap = 'round';
    trashCtx.stroke();
};
window.onmouseup = () => {
    isDrawing = false;
};
trashCanvas.ontouchstart = (e) => {
    e.preventDefault();
    isDrawing = true;
    const pos = getCoords(e);
    trashCtx.beginPath();
    trashCtx.moveTo(pos.x, pos.y);
};
trashCanvas.ontouchmove = (e) => {
    if(!isDrawing) return;
    e.preventDefault();
    const pos = getCoords(e);
    trashCtx.lineTo(pos.x, pos.y);
    trashCtx.strokeStyle = brushColor;
    trashCtx.lineWidth = brushSize;
    trashCtx.lineCap = 'round';
    trashCtx.stroke();
};
window.ontouchend = () => {
    isDrawing = false;
};
const catSupportPhrases = [
    "Кабель выдернут, все бесследно стерто. Стало хоть капельку легче? Я рядом!",
    "Пакеты улетели прямо в черную дыру. Ни одного байта не осталось, честно-пречестно!",
    "Готово! Все сгорело в виртуальном камине. Можешь выдохнуть - теперь здесь снова уютно и тихо.",
    "Мур-мяу, все очищено! Ты молодец, что не держишь все в себе."
];
function sendThoughtToVoid() {
    const textArea = document.getElementById('trash-text');
    const statusEl = document.getElementById('trash-status');
    const catFace = document.getElementById('trash-cat-face');
    const catSpeech = document.getElementById('trash-cat-speech');
    statusEl.textContent = "Разрыв соединения... Отправляем пакеты в далекий космос...";
    catFace.textContent = "(^_ _^) ==[RJ-45]";
    setTimeout(() => {
        textArea.value = "";
        clearTrashCanvas();
        const randomPhrase = catSupportPhrases[Math.floor(Math.random()*catSupportPhrases.length)];
        catFace.textContent = "(^> >^) ==[RJ-45]";
        catSpeech.textContent = randomPhrase;
        statusEl.textContent = "Успешно удалено навсегда (0% восстановлению не подлежит)";
        setTimeout(() => {
            statusEl.textContent = "";
            catFace.textContent = "(^. .^) ==[RJ-45]";
        }, 4000);
    }, 800);
}
function showRetroAlert(title,text) {
    document.getElementById('retro-alert-title').innerText = title;
    document.getElementById('retro-alert-text').innerText = text;
    document.getElementById('retro-alert-window').style.display = 'block';
}
function closeRetroAlert() {
    document.getElementById('retro-alert-window').style.display = 'none';
}
let stressCount = 0;
const catPhrases = [
    'Мяу! Хвост подключен, потери пакетов 0%. Потапай баги',
    'Пинг до спокойствия: 1 мс. Все под контролем',
    'Хвостом по столу - и баг сам испугался. Продолжаем!',
    'Если кто-то бесит - просто отключи патчкод в мыслях'
];
let catIdx = 0;
function makeSound(freq, duration) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+duration);
        osc.stop(ctx.currentTime+duration);
    } catch(e) {}
}
function hitStress(freq, duration) {
    makeSound(freq, duration);
    stressCount++;
    document.getElementById('stress-count').textContent = stressCount;
}
function pettCat() {
    makeSound(740, 0.08);
    catIdx = (catIdx+1)%catPhrases.length;
    document.getElementById('cat-msg').textContent = catPhrases[catIdx];
    stressCount++;
    document.getElementById('stress-count').textContent = stressCount;
}
function openAntiWindow() {
    document.getElementById('antistress-window').style.display = 'block';
}
function closeAntiWindow() {
    document.getElementById('antistress-window').style.display = 'none';
}
const CORRECT_PASSWORD = "1602";
function openPasswordWindow() {
    const passWin = document.getElementById('pass-window');
    passWin.style.display = 'block';
    const input = document.getElementById('secret-input');
    input.value = '';
    input.focus();
    input.onkeydown = function(e) {
        e.stopPropagation();
        if(e.key === 'Enter') {
            checkPassword();
        }
    };
    document.getElementById('pass-error').style.display = 'none';
}
function closePassWindow() {
    document.getElementById('pass-window').style.display = 'none';
}
function checkPassword() {
    const inputVal = document.getElementById('secret-input').value;
    if(inputVal === CORRECT_PASSWORD) {
        document.getElementById('pass-window').style.display = 'none';
        document.getElementById('secret-window').style.display = 'block';
    } else {
        document.getElementById('pass-error').style.display = 'block';
    }
}
function handleEnter(event) {
    if(event.key === 'Enter') {
        checkPassword();
    }
}
function closeSecretWindow() {
    document.getElementById('secret-window').style.display = 'none';
}
document.addEventListener('click', function(e) {
    if(e.target.closest('.room-hotspot')) {
        setTimeout(() => {
            const roomWin = document.getElementById('room-background').closest('.window');
            if(!roomWin) return;
            roomWin.querySelectorAll('.window').forEach(subWin => {
                if(subWin !== roomWin && subWin.style.display !== 'none') {
                    document.body.appendChild(subWin);
                    subWin.style.zIndex = '99999';
                }
            });
        }, 10);
    }
});