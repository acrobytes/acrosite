//----------------------------------------------------------------------------------------//
//================================WELCOME TO THE MATRIX=================================
//
//CREDIT: Acrobytes, Porkbun (https://porkbun.com/buniverse.html)
//----------------------------------------------------------------------------------------//

//===============================CONFIG===============================//
var canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d');
const dpr = window.devicePixelRatio || 1;

const root = document.documentElement;

var editorVisible = true;

const config = {
    //1: draws text. (selected at line 88-94
    //2: draws squares
    //3: draws circles
    drawType: 2,

    initialSweep: true,
    scanlines: false,

    speed: 30,

    isSolidLines: true,

    drawSize: 25,
    segmentSize: 25,

    randomSegOffset: false,
    segOffsetMin: -1,
    segOffsetMax: 1,

    minFontSize: 25,
    maxFontSize: 25,
    
    font: "\"Silkscreen\", monospace",

    letterSet: "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv~`!@#$%^&*()_-+={[}]|:;<,>.?/123456789",

    color: "#0009ff",
    backgroundColor: "#000000",
    flashColor: "#0009ff",
}

//===============================da code===============================//

window.addEventListener('resize', resize);


function setSpeed(ms) {
    config.speed = ms;
    clearInterval(timer);
    timer = setInterval(draw, config.speed);
}

var columns = 0;
var drops = [];

var xPad = 0;

try { Object.assign(config, JSON.parse(localStorage.getItem('matrixConfig'))); } catch {}

function resize() {
    drops.length = 0;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    columns = Math.ceil(window.innerWidth / config.segmentSize);
    xPad = (window.innerWidth - columns * config.segmentSize) / 2;
    if (config.initialSweep === true || config.scanlines === true) {
        while (drops.length < columns) drops.push(0);
    } else {
        while (drops.length < columns) drops.push(-Math.floor(Math.random() * 30));
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    root.style.background = config.color;

    root.style.setProperty('--accent', config.color);
    root.style.setProperty('--background-color', config.backgroundColor);
    console.log("brudda" + root.style.getPropertyValue('--background-color'));
    root.style.setProperty('--height', canvas.height / 2 + "px");
}
resize();

function cleanMatrix() {
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
}

function restartMatrix() {
    drops.length = 0;
    resize();
    cleanMatrix();
}

/*var letters = "";
function setupText() {
    if (config.drawType === 1) {
        letters = [...config.letterSet];
    }
}

setupText();*/

function draw() {
    ctx.globalAlpha = 2.5 / (window.innerHeight / config.segmentSize);
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalAlpha = 1;

    for (let i = 0; i < drops.length; i++) {
        if (config.isSolidLines === false) {
            if (Math.floor(Math.random() * (2)) === 1) {
                ctx.fillStyle = 'rgba(0, 0, 0, 0)';
            } else {
                ctx.fillStyle = config.color;
            }
        } else {
            ctx.fillStyle = config.color;
        }

        let offset = (config.segmentSize - config.drawSize) / 2;

        if (config.randomSegOffset === true) {
            var xSegmentSize = config.segmentSize + (Math.random() * (config.segOffsetMax - config.segOffsetMin) + config.segOffsetMax);
        } else {
            xSegmentSize = config.segmentSize;
        }

        if (config.drawType === 1) { //TEXT
            let randomSize = Math.floor(Math.random() * (config.maxFontSize - config.minFontSize + 1)) + config.minFontSize;
            ctx.font = randomSize + "px " + config.font;
            let text = config.letterSet[Math.floor(Math.random() * config.letterSet.length)];
            ctx.fillText(text, xPad + i * xSegmentSize, drops[i] * config.segmentSize);
        } else if (config.drawType === 3) { //CIRCLES
            ctx.beginPath();
            ctx.arc(xPad + i * xSegmentSize + offset, drops[i] * config.segmentSize + offset, config.drawSize / 2, 0, 2 * Math.PI);
            ctx.fill();
        } else { //SQUARES
            ctx.fillRect(xPad + i * xSegmentSize + offset, drops[i] * config.segmentSize + offset, config.drawSize, config.drawSize);
        }

        drops[i]++;
        if (config.scanlines === false) {
            if (config.segmentSize > 20) {
                if (drops[i] * config.segmentSize > window.innerHeight && Math.random() > 0.95) {
                    drops[i] = 0;
                }
            } else if (config.segmentSize > 5) {
                if (drops[i] * config.segmentSize > window.innerHeight && Math.random() > 0.97) {
                    drops[i] = 0;
                }
            } else if (config.segmentSize > 3) {
                if (drops[i] * config.segmentSize > window.innerHeight && Math.random() > 0.99) {
                    drops[i] = 0;
                }
            } else {
                if (drops[i] * config.segmentSize > window.innerHeight && Math.random() > 0.999) {
                    drops[i] = 0;
                }
            }
        } else {
            if (drops[i] * config.segmentSize > window.innerHeight) {
                drops[i] = 0;
            }
        }
    }
}

let timer = setInterval(draw, config.speed);