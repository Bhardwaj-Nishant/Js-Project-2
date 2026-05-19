let board  = document.querySelector(".board");
let startButton = document.querySelector(".strt-btn");
let modal = document.querySelector(".modal");
let startGame = document.querySelector(".start-game");
let gameOver = document.querySelector(".game-over");
let restartButton = document.querySelector(".restrt-btn");
let highScoreElement = document.querySelector("#high-score");
let scoreElement = document.querySelector("#score");
let timeElement = document.querySelector("#time");
let endHighScore = document.querySelector("#end-high-score");
let endScore = document.querySelector("#end-score");


let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerText = highScore;

let score = 0;

let time = `00-00`;
let timerIntervalId = null;

let blockSize = 30;

let availableWidth = window.innerWidth * 0.8;
let availableHeight = window.innerHeight * 0.8;

let cols = Math.floor(availableWidth / blockSize);
let rows = Math.floor(availableHeight / blockSize);

board.style.gridTemplateColumns =
    `repeat(${cols}, ${blockSize}px)`;

board.style.gridTemplateRows =
    `repeat(${rows}, ${blockSize}px)`;

board.style.width = `${cols * blockSize}px`;
board.style.height = `${rows * blockSize}px`;

let blocks = {};
let snake = [ {
    x: 1, y: 3
}, {
    x: 1, y: 2
}];
let direction = "right";
let nextDirection = direction;

let food = generateFood();

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        let block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
};

function render(){
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
};
render();

let gameloop = null;
startButton.addEventListener("click",()=>{
    modal.style.display = "none";

    gameLoop = setInterval(()=>{
    let head = null;
    direction = nextDirection;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction == "left"){
        head = {x:snake[0].x, y:snake[0].y-1};
    }
    else if(direction == "right"){
        head = {x:snake[0].x, y:snake[0].y+1};
    }
    else if(direction == "up"){
        head = {x:snake[0].x-1, y:snake[0].y};
    }
    else if(direction == "down"){
        head = {x:snake[0].x+1, y:snake[0].y};
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    if(head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols){
        clearInterval(gameLoop);
        modal.style.display = "flex";
        startGame.style.display = "none";
        gameOver.style.display = "flex";
        endHighScore.innerText = highScore;
        endScore.innerText = score;
        return;
    }

    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = generateFood()
        blocks[`${food.x}-${food.y}`].classList.add("food")

        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;

        if(score>highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
            highScoreElement.innerText = score;
        }
    }
    else{
        snake.unshift(head)
        snake.pop()
    }

    render()
},300);
    intervalId = setInterval(()=> {render()}, 300)
})


addEventListener("keydown", (event)=>{
    if(event.key=="ArrowUp" && direction!="down"){
        nextDirection = "up";
    }
    else if(event.key=="ArrowDown" && direction!="up"){
        nextDirection = "down";
    }
    else if(event.key=="ArrowLeft" && direction!="right"){
        nextDirection = "left";
    }
    else if(event.key=="ArrowRight" && direction!="left"){
        nextDirection = "right";
    }
})

restartButton.addEventListener("click",restartGame);
function restartGame(){
    clearInterval(gameLoop);
    blocks[`${food.x}-${food.y}`]
        .classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`]
            .classList.remove("fill");
    });

    modal.style.display = "none";
    snake = [
        {x:1, y:3},
        {x:1, y:2}
    ];
    direction = "right";
    nextDirection = "right";
    food = generateFood();

    endHighScore.innerText = highScore;
    endScore.innerText = score;
    highScoreElement.innerText = highScore;
    score = 0;
    scoreElement.innerText = score;
    timeElement.innerText = "00-00";

    render();
    startGameLoop();
}

function startGameLoop(){
    gameLoop = setInterval(()=>{
    let head = null;
    direction = nextDirection;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction == "left"){
        head = {x:snake[0].x, y:snake[0].y-1};
    }
    else if(direction == "right"){
        head = {x:snake[0].x, y:snake[0].y+1};
    }
    else if(direction == "up"){
        head = {x:snake[0].x-1, y:snake[0].y};
    }
    else if(direction == "down"){
        head = {x:snake[0].x+1, y:snake[0].y};
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    if(head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols){
        clearInterval(gameLoop);
        modal.style.display = "flex";
        startGame.style.display = "none";
        gameOver.style.display = "flex";
        endHighScore.innerText = highScore;
        endScore.innerText = score;
        return;
    }

    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = generateFood();
        blocks[`${food.x}-${food.y}`].classList.add("food")

        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;
        if(score>highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
            highScoreElement.innerText = score;
        }
    }
    else{
        snake.unshift(head)
        snake.pop()
    }

    render()
},300);
}

function startTimer() {
    clearInterval(timerIntervalId);
    modal.style.display = "none";
    
    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split("-").map(Number);

        if (sec == 59) {
            min++;
            sec = 0;
        } else {
            sec++;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;

    }, 1000);
}

startButton.addEventListener("click", startTimer);

restartButton.addEventListener("click", () => {

    time = "00-00";
    timeElement.innerText = time;

    startTimer();
});

function generateFood(){
    let newFood;
    let isOnSnake = true;
    while(isOnSnake){
        newFood = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
        isOnSnake = snake.some(segment => {
            return (
                segment.x == newFood.x &&
                segment.y == newFood.y
            );
        });
    }
    return newFood;
}

