const snake = document.querySelector('.box');
const snake2 = document.querySelector('.box1');
const snakeFood = document.querySelector('.food');
const startBtn = document.querySelector('.start');
const game = document.querySelector('.boundary');
const incSnake = document.querySelector('.snake');
const bite = document.querySelector('.bite');
const smooth = document.querySelector('.smooth');
const score = document.querySelector('.score');
const restartBtn = document.querySelector('.restart');
const overBox = document.querySelector('.gameover');
const restartOverBtn = document.querySelector('.over');
const trans = document.querySelector('.trans');
const scoreTotal = document.querySelector('.scoretotal');


var ro = [];
var snakeBody = [snake];

var posx = [40];
var posy = [20];
// game.disabled = true;

snake.style.display = "none";
snakeFood.style.display = "none";

let x = 40;
let y = 20;
let speed = 10;
let gameWidth = 700;
let gameHeight = 500;
let rotate = 0;
// let flag = 0;
let sfX;
let sfY;
let count = 0;


restartBtn.disabled = true;

function rotateFun(rot) {
    snake.style.transform = `rotate(${rot}deg)`;
    // console.log(rot);
    ro.push(rot);
}

function afterOver() {
    overBox.style.display = "none";
    trans.style.display = "none";
    restartGame()
}


function borderCross() {
    if (ro[ro.length - 1] == 0 || ro[ro.length - 1] == 180) {
        if (posx[posx.length - 1] == 0 || posx[posx.length - 1] == 680) {
            // alert("GameOver");
            overBox.style.display = "flex";
            trans.style.display = "flex";
            game.disabled = true;
            scoreTotal.innerText = count;
            restartGame();
        }

    }
    if (ro[ro.length - 1] == 90 || ro[ro.length - 1] == 270) {
        if (posy[posy.length - 1] == 0 || posy[posy.length - 1] == 480) {
            // alert("GameOver");
            overBox.style.display = "flex";
            game.disabled = true;
            restartGame();
        }
    }

}

function checkCollision() {
    if (x < sfX + 20 && x + 20 > sfX && y < sfY + 20 && y + 20 > sfY) {
        bite.currentTime = 0;
        bite.play();
        // console.log("Eaten!");
        count++;
        score.innerText = count;
        snakeFood.style.display = "none";

        sfX = Math.floor(Math.random() * 700);
        sfY = Math.floor(Math.random() * 500);

        snakeFood.style.top = sfY + "px";
        snakeFood.style.left = sfX + "px";
        let r = Math.floor(Math.random() * 255);
        let g = Math.floor(Math.random() * 255);
        let b = Math.floor(Math.random() * 255);
        snakeFood.style.backgroundColor = `rgb(${r},${g},${b})`;
        snakeFood.style.display = "flex";

        // let div = 
        // incSnake.appendChild = 

        let newPart = document.createElement("div");
        newPart.textHTML = `<div class="box"></div>`
        // document.incSnake.appendChild(newPart);
        newPart.classList.add("snakePart");
        // newPart.style.width = "20px";
        // newPart.style.height = "20px";
        newPart.style.background = "green";

        incSnake.appendChild(newPart);
        // console.log(newPart);
        snakeBody.push(newPart);
        // snakeBody
    }

}

function update() {
    // keep snake inside boundary
    x = Math.max(0, Math.min(gameWidth - 20, x)); // Adjust for snake width
    y = Math.max(0, Math.min(gameHeight - 20, y)); // Adjust for snake height
    // console.log("x:"+posx);
    // console.log("y:"+posy);
    posx.push(x);
    posy.push(y);
    // console.log(posx, posy);
    snakeBody[0].style.left = posx[posx.length - 1] + "px";
    snakeBody[0].style.top = posy[posy.length - 1] + "px";

    // apply positions to snake segments
    for (let i = 1; i < snakeBody.length; i++) {
        snakeBody[i].style.left = posx[posx.length - i - 2] + "px";
        snakeBody[i].style.top = posy[posy.length - i - 2] + "px";
        snakeBody[i].style.transform = `rotate(${ro[ro.length - i - 2]}deg)`;
        if (ro[ro.length - i - 2] !== ro[ro.length - i - 3]) {
            snakeBody[i].style.borderRadius = "5px";
        }
    }

    checkCollision();
    borderCross();
}
function sound() {
    smooth.currentTime = 0;
    smooth.play();
    setInterval(() => {
        smooth.currentTime = 0;
        smooth.play();
    }, 10000);
}

function startGame() {
    restartBtn.disabled = false;
    sound();
    snake.style.display = "flex";
    snakeFood.style.display = "flex";
    setInterval(() => {
        sfX = Math.floor(Math.random() * 700);
        sfY = Math.floor(Math.random() * 500);
        // console.log(sfX);
        // console.log(sfY);
        snakeFood.style.top = sfY + "px";
        snakeFood.style.left = sfX + "px";
        //    collision detection
    }, 4000);
}

document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") {
        // flag = 1;
        // repeate();
        // let i = 0;
        // if (flag == 1) {
        // const timer = setInterval(() => {
        //     if(e.key !== "ArrowRight"){
        //         console.log("stop");
        //         clearInterval(timer);
        //         return;
        //     }
        //     if (i >= Math.max(0, Math.min(gameWidth - 50, x))) {
        //         clearInterval(timer);   // stop after 20 moves
        //         return;
        //     }


        //     i++;
        // }, 100);
        // // }
        x = x + speed;
        // update();
        rotate = 0;
        rotateFun(rotate);
    }

    if (e.key === "ArrowLeft") {
        // let i = 0;
        // if (flag == 1) {
        // const timer = setInterval(() => {
        // if (i >= 63) {
        // clearInterval(timer);   // stop after 20 moves
        // return;
        // }

        x = x - speed;
        // update();
        // i++;
        // }, 100);

        rotate = 180;
        rotateFun(rotate);
    }

    if (e.key === "ArrowDown") {
        y += speed;
        rotate = 90;
        rotateFun(rotate);
    }

    if (e.key === "ArrowUp") {
        y -= speed;
        rotate = 270;
        rotateFun(rotate);
    }

    update();


})
// function restartGame() {
//     snake.style.display = "flex"
//     snake.style.top = "20px";
//     snake.style.left = "20px";
//     // incSnake.innerHTML = "";
//     for (let i = 1; i < snakeBody.length; i++) {
//         incSnake.removeChild(incSnake.children[i]);
//         posx.splice(i,1);
//         posy.splice(i,1);
//         ro.splice(i-1,1);
//         console.log(posx);
//         console.log(posy);
//         console.log(ro);
//     }
//     ro = [];
//     snakeBody.length = 0;
//     console.log(snakeBody);

//     posx = [40];
//     posy = [20];
//     count = 0;
//     snakeFood.style.top = "20px";
//     snakeFood.style.left = "20px";
//     // startGame();
// }

function restartGame() {

    // Reset snake head position
    x = 40;
    y = 20;
    snake.style.left = x + "px";
    snake.style.top = y + "px";
    rotateFun(0);

    // Remove all snake parts except head
    while (snakeBody.length > 1) {
        let last = snakeBody.pop();     // remove last element from array
        incSnake.removeChild(last);     // remove from DOM
    }

    // Reset arrays
    posx = [40];
    posy = [20];
    ro = [];

    // Reset score
    count = 0;
    score.innerText = 0;

    // Reset food position
    sfX = 20;
    sfY = 20;
    snakeFood.style.left = "20px";
    snakeFood.style.top = "20px";

    console.log("Restart complete");
}

restartOverBtn.addEventListener('click', afterOver);
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);
