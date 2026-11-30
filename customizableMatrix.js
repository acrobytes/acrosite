//----------------------------------------------------------------------------------------//
//
//https://acrobytes.net/customizablematrix.js
//
//================================WELCOME TO THE (customizable) MATRIX=================================
//Do you want just the matrix?
//https://acrobytes.net/justmatrixplz.html
//
//Feel free to steal, modify, monetize, damage, corrupt, plagiarise, or explode this code
//(yk cause i did the same for *some* of it)
//
//CREDIT
//https://porkbun.com/buniverse.html
//THANK YOU FOR THIS W CODE
//HEAVILY modified by me Acrobytes of course
//----------------------------------------------------------------------------------------//


//===============================CONFIG===============================//
var canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d');
const dpr = window.devicePixelRatio || 1;

const root = document.documentElement;

const config = {
    //1: draws text. (selected at line 88-94
    //2: draws squares
    //3: draws circles
    drawType: 2,

    initialSweep: true,

    //controls the DELAY so lower faster, higher slower
    speed: 50,

    //If false there is a 50/50 to fill an item as transparent
    //This toggles that
    isSolidLines: false,

    drawSize: 30,
    //config.segmentSize: This is basically the box designated to each thing draw. The bigger it is the more space there is between things. If its less than config.drawSize then there will be an overlap
    segmentSize: 30,

    //if true randomly draws new characters slightly to the right or left
    //if false then you clearly have ocd (and are a sane person)
    randomSegOffset: false,
    segOffsetMin: -1,
    segOffsetMax: 1,

    //If you want randomized config.font size
    //(Set to the save value if you don't want random
    minFontSize: 30,
    maxFontSize: 30,
    
    font: "\"Silkscreen\", monospace",

    //color picker. Both support custom colors. HOWEVER, config.color supports any color format but config.backgroundColor NEEEEEDS rgba format           (config.color also supports css colors. like "purple")
    //                                                                                                (because of opacity things :)
    //If you set config.backgroundColor to an unsupported value it will default to black
    color: "#0009ff",
    backgroundColor: "rgba(0, 0, 0, 1)",
    //config.flashColor: when site first loads this color will "flash" or appear as the background then fade
    //to disable simply set to the same as background color
    flashColor: "rgba(0, 9, 255, 1)",
}

//===============================code for da buttons/inputs===============================//
window.addEventListener('beforeunload', (e) => {
    e.preventDefault();
    e.returnValue = '';
});

const speedInput = document.getElementById('speedInput');
if (speedInput) {
    speedInput.addEventListener('input', () => {
        speedInput.value = speedInput.value.replace(/[^0-9]/g, '');
    });
    speedInput.addEventListener('change', () => {
        const n = Number(speedInput.value);
        if (!n) {
            speedInput.value = config.speed;
        } else {
            config.speed = n;
        }
        clearInterval(timer);
        timer = setInterval(draw, config.speed);
        setButtons();
        restartMatrix();
    })
}

const drawSizeInput = document.getElementById('drawSizeInput');
if (drawSizeInput) {
    drawSizeInput.addEventListener('input', () => {
        drawSizeInput.value = drawSizeInput.value.replace(/[^0-9]/g, '');
    });
    drawSizeInput.addEventListener('change', () => {
        const n = Number(drawSizeInput.value);
        if (!n) {
            drawSizeInput.value = config.drawSize;
        } else {
            config.drawSize = n;
        }
        setButtons();
        restartMatrix();
    })
}

const segSizeInput = document.getElementById('segSizeInput');
if (segSizeInput) {
    segSizeInput.addEventListener('input', () => {
        segSizeInput.value = segSizeInput.value.replace(/[^0-9]/g, '');
    });
    segSizeInput.addEventListener('change', () => {
        const n = Number(segSizeInput.value);
        if (!n) {
            segSizeInput.value = config.segmentSize;
        } else {
            config.segmentSize = n;
        }
        setButtons();
        restartMatrix();
    })
}

const minFontSizeInput = document.getElementById('minFontSizeInput');
if (minFontSizeInput) {
    minFontSizeInput.addEventListener('input', () => {
        minFontSizeInput.value = minFontSizeInput.value.replace(/[^0-9]/g, '');
    });
    minFontSizeInput.addEventListener('change', () => {
        const n = Number(minFontSizeInput.value);
        if (!n || n > config.maxFontSize) {
            minFontSizeInput.value = config.minFontSize;
        } else {
            config.minFontSize = n;
        }
        setButtons();
        restartMatrix();
    })
}

const maxFontSizeInput = document.getElementById('maxFontSizeInput');
if (maxFontSizeInput) {
    maxFontSizeInput.addEventListener('input', () => {
        maxFontSizeInput.value = maxFontSizeInput.value.replace(/[^0-9]/g, '');
    });
    maxFontSizeInput.addEventListener('change', () => {
        const n = Number(maxFontSizeInput.value);
        console.log(config.minFontSize);
        if (!n || n < config.minFontSize) {
            maxFontSizeInput.value = config.maxFontSize;
        } else {
            config.maxFontSize = n;
        }
        setButtons();
        restartMatrix();
    })
}

const colorInput = document.getElementById('colorInput');
if (colorInput) {
    colorInput.addEventListener('change', () => {
        if (colorInput.value === "") {
            colorInput.value = config.color;
        } else {
            config.color = colorInput.value;
        }
        setButtons();
        restartMatrix();
    })
}

const backgroundColorInput = document.getElementById('backgroundColorInput');
if (backgroundColorInput) {
    backgroundColorInput.addEventListener('change', () => {
        if (backgroundColorInput.value === "") {
            backgroundColorInput.value = config.backgroundColor;
        } else {
            config.backgroundColor = backgroundColorInput.value;
        }
        setButtons();
        restartMatrix();
    })
}

function drawTypeButton() {
    config.drawType += 1;
    if (config.drawType === 1) {
        setupText();
    }
    setButtons();
    //cleanMatrix();
    restartMatrix();
}

function initialSweepButton() {
    switch (config.initialSweep) {
        case true:
            config.initialSweep = false;
            break;
        case false:
            config.initialSweep = true;
            break;
    }
    setButtons();
    restartMatrix();
}

function solidLinesButton() {
    switch (config.isSolidLines) {
        case true:
            config.isSolidLines = false;
            break;
        case false:
            config.isSolidLines = true;
            break;
    }
    setButtons();
    restartMatrix();
}

function setButtons() {
    const drawTypeButton = document.getElementById('drawType');
    const initialSweepButton = document.getElementById('initialSweep');
    const solidLinesButton = document.getElementById('solidLines');
    //SPEED INPUT WAS ALREADY DECLARED
    //DRAWSIZE INPUT WAS ALREADY DECLARED
    //SEGMENTSIZE INPUT WAS ALREADY DECLARED
    //MINFONTSIZE INPUT WAS ALREADY DECLARED

    if (drawTypeButton) {
        if (config.drawType >= 4) {
            config.drawType = 1;
            setupText();
        }
        switch (config.drawType) {
            case 1:
                drawTypeButton.innerHTML = 'Draw Type: <span class="altText">Text</span>';
                break;
            case 2:
                drawTypeButton.innerHTML = 'Draw Type: <span class="altText">Square</span>';
                break;
            case 3:
                drawTypeButton.innerHTML = 'Draw Type: <span class="altText">Circles</span>';
                break;
        }
    }

    if (initialSweepButton) {
        if (config.initialSweep === true) {
            initialSweepButton.innerHTML = 'Initial Sweep: ' + '<span class="altText">' + config.initialSweep + '</span>';
        } else {
            initialSweepButton.innerHTML = 'Initial Sweep: ' + '<span class="altText" style="color: rgb(255, 9, 0)">' + config.initialSweep + '</span>';
        }
    }

    if (solidLinesButton) {
        if (config.isSolidLines === true) {
            solidLinesButton.innerHTML = 'Sold lines: ' + '<span class="altText">' + config.isSolidLines + '</span>';
        } else {
            solidLinesButton.innerHTML = 'Sold lines: ' + '<span class="altText" style ="color: rgb(255, 9, 0)">' + config.isSolidLines + '</span>';
        }
    }

    if (speedInput) {
        speedInput.value = config.speed;
    }

    if (drawSizeInput) {
        drawSizeInput.value = config.drawSize;
    }

    if (segSizeInput) {
        segSizeInput.value = config.segmentSize;
    }

    if (minFontSizeInput) {
        minFontSizeInput.value = config.minFontSize;
    }

    if (maxFontSizeInput) {
        maxFontSizeInput.value = config.maxFontSize;
    }

    if (colorInput) {
        colorInput.value = config.color;
    }

    if (backgroundColorInput) {
        backgroundColorInput.value = config.backgroundColor;
    }
}
//===============================da code===============================//

//if (colorList[colorList.indexOf(config.flashColor) + 1] !== "blue") {
//    config.flashColor = colorList[colorList.indexOf(config.flashColor) + 1];
//}

root.style.background = config.flashColor;

window.addEventListener('resize', resize);


var columns = 0;
var drops = [];

var xPad = 0;

function resize() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    columns = Math.ceil(window.innerWidth / config.segmentSize);
    xPad = (window.innerWidth - columns * config.segmentSize) / 2;
    if (config.initialSweep === true) {
        while (drops.length < columns) drops.push(0);
    } else {
        while (drops.length < columns) drops.push(-Math.floor(Math.random() * 30));
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

var letters = "";
function setupText() {
    if (config.drawType === 1) {
        letters = 'ﾊßå∑…¬˚∆∂øˆ˙ø∑∫´˜≈ªº¡ºª™˙∂uibcπøˆ≤≥µß˜å';
        //letters = "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv~`!@#$%^&*()_-+={[}]|:;<,>.?/123456789"
        //letters = '01'
        //letters = '  ..ﾜ'
        letters = [...letters];
    }
}

setupText();

// Setting up the draw function
/*if (colorList[colorList.indexOf(config.color) + 1] !== "blue") {
    config.color = colorList[colorList.indexOf(config.color) + 1];
}

if (colorList[colorList.indexOf(config.backgroundColor) + 1] !== "blue") {
    config.backgroundColor = colorList[colorList.indexOf(config.backgroundColor) + 1];
}*/

setButtons();

function draw() {
    console.log(config.flashColor);
    if (config.backgroundColor.charAt(3) === 'a') {
        ctx.fillStyle = config.backgroundColor.slice(0, config.backgroundColor.length - 2) + "0.045)";
    } else {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.045)';
    }

    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = 0; i < drops.length; i++) {
        let randomSize = Math.floor(Math.random() * (config.maxFontSize - config.minFontSize + 1)) + config.minFontSize;

        ctx.font = randomSize + "px " + config.font;

        if (config.isSolidLines === false) {
            if (Math.floor(Math.random() * (2)) !== 1) {
                ctx.fillStyle = 'rgba(0, 0, 0, 0)';
            } else {
                ctx.fillStyle = config.color;
            }
        } else {
            ctx.fillStyle = config.color;
        }

        var offset = (config.segmentSize - config.drawSize) / 2;

        if (config.randomSegOffset === true) {
            var xSegmentSize = config.segmentSize + (Math.random() * (config.segOffsetMax - config.segOffsetMin) + config.segOffsetMax);
        } else {
            xSegmentSize = config.segmentSize;
        }

        if (config.drawType === 1) {
            if (Math.floor(Math.random() * (90000)) === 1) {
                var text = '😁';
                //if your lucky
            } else {
                var text = letters[Math.floor(Math.random() * letters.length)];
            }
            ctx.fillText(text, xPad + i * xSegmentSize, drops[i] * config.segmentSize);

        } else if (config.drawType === 3) {
            ctx.beginPath();
            ctx.arc(xPad + i * xSegmentSize + offset, drops[i] * config.segmentSize + offset, config.drawSize / 2, 0, 2 * Math.PI);
            ctx.fill();
        } else {
            ctx.fillRect(xPad + i * xSegmentSize + offset, drops[i] * config.segmentSize + offset, config.drawSize, config.drawSize);
        }

        drops[i]++;
        if (drops[i] * config.segmentSize > window.innerHeight && Math.random() > 0.95) {
            drops[i] = 0;
        }
    }
}

// Loop the animation
let timer = setInterval(draw, config.speed);


//  :D