let canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d');
const body = document.getElementById('body');
const root = document.documentElement;

const popup = document.getElementById('canvas-popup');
const card = document.getElementById('card');

let grid = [];

const config = {
    //1: CIRCLE
    //2: TEXT
    //3: SQUARE
    //random: PICKS RANDOMLY BETWEEN THE 3
    drawType: 3,
    
    drawSize: 30,
    trailDrawSize: 29,
    segmentSize: 30,

    //Smaller = faster
    speed: 50,

    letters: "0123456789`~!@#$%^&*()-_=+",
    //letters: "😂🙈🎶👀🤠🫥😱🥶",
    //letters: "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv",

    cursorType: "pen",

    color: "white",
    trailColor: '#cacaca',
    eraserColor: '#181818',
    backgroundColor: "black",
}

config.letters = [...config.letters];

let mouseX = 0;
let mouseY = 0;
let mouseDown = false;
document.addEventListener('mousemove', (e) => {
    mouseX = Math.ceil(e.clientX / config.segmentSize);
    mouseY = Math.ceil(e.clientY / config.segmentSize);
    updateMouse();
});
window.addEventListener('resize', resize);

document.addEventListener('mousedown', function() {
    mouseDown = true;
    updateMouse();
});
document.addEventListener('mouseup', function() {
    mouseDown = false;
    updateMouse();
});

const alert = document.getElementById('alert');
document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === "r") {
        resize();
    } else if (e.key === " ") {
        if (config.cursorType === "pen") {
            config.cursorType = "eraser";
            body.style.cursor = "url(\'cursor-eraser.png\'),auto";
        } else {
            config.cursorType = "pen";
            body.style.cursor = "url(\'cursor-pen.png\'),auto";
        }
    } else if (popup.style.visibility === 'hidden'){
        alert.style.visibility = 'visible';
        setTimeout(() => {alert.style.visibility = 'hidden';}, 1500);
    }
});

let rows = Math.ceil(window.innerWidth / config.segmentSize);
let columns = Math.ceil(window.innerHeight / config.segmentSize);

function updateMouse() {
    if (mouseX > 0 && rows > mouseX && mouseY > 0 && columns > mouseY) {
        if (mouseDown === false) {
            if (grid[mouseX][mouseY] !== "toggled") {
                grid[mouseX][mouseY] = 1;
            }
        } else if (config.cursorType === "pen") {
            grid[mouseX][mouseY] = "toggled";
        } else if (config.cursorType === "eraser") {
            if (grid[mouseX][mouseY] === "toggled") {
                grid[mouseX][mouseY] = 1;
            } else {
                grid[mouseX][mouseY] = 1;
            }
        }
    }
}

function resize() {
    rows = Math.ceil(window.innerWidth / config.segmentSize);
    columns = Math.ceil(window.innerHeight / config.segmentSize);
    grid.length = 0;
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let i = 0; i < columns; i++) {
            row.push(0);
        }
        grid.push(row);
    }
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    body.width = window.innerWidth;
    body.height = window.innerHeight;
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            grid[i][j] = 0;
        }
    }
}

function hidePopup() {
    popup.style.visibility = 'hidden';
    card.style.visibility = 'hidden';
    body.style.cursor = "url(\'cursor-pen.png\'),auto";
    resize();
    setInterval(draw, config.speed);
}

function draw() {
    ctx.globalAlpha = 1
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            let ds = config.drawSize;
            if (grid[r][c] === "toggled") {
                ctx.fillStyle = config.color;
                ctx.globalAlpha = 1;
            } else {
                if (config.cursorType === "pen") {
                    ctx.fillStyle = config.trailColor;
                } else {
                    ctx.fillStyle = config.eraserColor;
                }
                ctx.globalAlpha = grid[r][c];
                ds = config.trailDrawSize;
            }


            let random = 0;
            if (typeof config.drawType === "string") {
                if (config.drawType.toLowerCase() === "random") {
                    random = Math.floor(Math.random() * (3 - 1 + 1)) + 1
                }
            }

            if (config.drawType === 1 || random === 1) {
                ctx.beginPath();
                ctx.arc((r * config.segmentSize) - (ds / 2), (c * config.segmentSize) - ds, ds / 2, 0, 2 * Math.PI);
                ctx.fill();
            } else if (config.drawType === 2 || random === 2) {
                ctx.font = ds + "px 'Silkscreen', monospace";
                let text = config.letters[Math.floor(Math.random() * config.letters.length)];
                ctx.fillText(text, r * config.segmentSize, c * config.segmentSize);
            } else if (config.drawType === 3 || random === 3) {
                ctx.fillRect((r * config.segmentSize) - (ds / 2), (c * config.segmentSize) - ds, ds, ds);
            }
        }
    }

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] > 0.05) {
                grid[i][j] -= 0.05;
            } else  if (grid[i][j] !== "toggled") {
                grid[i][j] = 0;
            }
        }
    }
}


resize();