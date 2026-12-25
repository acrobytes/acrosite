let canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d');
const body = document.getElementById('body');
const root = document.documentElement;

const popup = document.getElementById('canvas-popup');
const card = document.getElementById('card');

let cardVisible = true;

let grid = [];

let drawSize = 30;
let segmentSize = 30;
let trailDrawSize = 29;

//Smaller = faster
let speed = 33;

const config = {
    //1: TEXT
    //2: SQUARES
    //3: CIRCLE
    //random: PICKS RANDOMLY BETWEEN THE 3
    drawType: 2,

    letterSet: "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv~`!@#$%^&*()_-+={[}]|:;<,>.?/123456789",

    cursorType: "pen",

    color: 'white',
    eraserColor: '#181818',
    backgroundColor: "black",
}

try { Object.assign(config, JSON.parse(localStorage.getItem('matrixConfig'))); } catch {}

console.log(root.style.getPropertyValue('--accent').trim());

config.letterSet = [...config.letterSet];

let mouseX = 0;
let mouseY = 0;
let mouseDown = false;
document.addEventListener('mousemove', (e) => {
    mouseX = Math.ceil(e.clientX / segmentSize);
    mouseY = Math.ceil(e.clientY / segmentSize);
    updateMouse();
});
window.addEventListener('redrawSize', redrawSize);

document.addEventListener('mousedown', function() {
    if (cardVisible === false) {
        mouseDown = true;
    }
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
        redrawSize();
    } else if (e.key === " ") {
        if (config.cursorType === "pen") {
            config.cursorType = "eraser";
            body.style.cursor = "url(\'assets/cursor-eraser.png\'),auto";
        } else {
            config.cursorType = "pen";
            body.style.cursor = "url(\'assets/cursor-pen.png\'),auto";
        }
    } else if (e.key.toLowerCase() === "escape") {
        if (card.style.visibility === "hidden") {
            card.style.visibility = "visible";
            document.getElementById('canvas-popup').style.visibility = "visible";
            body.style.cursor = "url(\'assets/cursor.png\'),auto";
            cardVisible = true;
            mouseDown = false;
        } else {
            hidePopup();
        }
    } else if (popup.style.visibility === 'hidden'){
        alert.style.visibility = 'visible';
        setTimeout(() => {alert.style.visibility = 'hidden';}, 1500);
    }
});

let rows = Math.ceil(window.innerWidth / segmentSize);
let columns = Math.ceil(window.innerHeight / segmentSize);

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

function redrawSize() {
    rows = Math.ceil(window.innerWidth / segmentSize);
    columns = Math.ceil(window.innerHeight / segmentSize);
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
    ctx.fillStyle = config.backgroundColor;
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
    body.style.cursor = "url(\'assets/cursor-pen.png\'),auto";
    cardVisible = false;

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] !== "toggled") {
                grid[i][j] = 0;
            }
        }
    }
}

function draw() {
    if (cardVisible === false) {
        ctx.globalAlpha = 1
        ctx.fillStyle = config.backgroundColor;
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[r].length; c++) {
                let ds = drawSize;
                if (grid[r][c] === "toggled") {
                    ctx.fillStyle = config.color;
                    ctx.globalAlpha = 1;
                } else {
                    if (config.cursorType === "pen") {
                        ctx.fillStyle = config.color;
                    } else {
                        ctx.fillStyle = config.eraserColor;
                    }
                    ctx.globalAlpha = grid[r][c];
                    ds = trailDrawSize;
                }


                let random = 0;
                if (typeof config.drawType === "string") {
                    if (config.drawType.toLowerCase() === "random") {
                        random = Math.floor(Math.random() * (3 - 1 + 1)) + 1
                    }
                }

                if (config.drawType === 1 || random === 1) {
                    ctx.font = ds + "px 'Silkscreen', monospace";
                    let text = config.letterSet[Math.floor(Math.random() * config.letterSet.length)];
                    ctx.fillText(text, r * segmentSize, c * segmentSize);
                } else if (config.drawType === 2 || random === 2) {
                    ctx.fillRect((r * segmentSize) - (ds / 2), (c * segmentSize) - ds, ds, ds);
                } else if (config.drawType === 3 || random === 3) {
                    ctx.beginPath();
                    ctx.arc((r * segmentSize) - (ds / 2), (c * segmentSize) - ds, ds / 2, 0, 2 * Math.PI);
                    ctx.fill();
                }
            }
        }

        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[i].length; j++) {
                if (grid[i][j] > 0.05) {
                    grid[i][j] -= 0.05;
                } else if (grid[i][j] !== "toggled") {
                    grid[i][j] = 0;
                }
            }
        }
    }
}


redrawSize();
setInterval(draw, speed);