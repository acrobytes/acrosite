//----------------------------------------------------------------------------------------//
//
//https://acrobytes.net/matrix.js
//
//================================WELCOME TO THE MATRIX=================================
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

//Colors MUST be in rgba format
//i.e. 'rgba(0, 9, 255, 1)'
const colorList = ["blue", "rgba(0, 9, 255, 1)", "light blue", "rgba(78, 85, 255, 1)", "green", "rgba(0, 255, 0, 1)", "red", "rgba(145, 46, 39, 1)", "yellow", "rgba(191, 207, 39, 1)", "black", "rgba(0, 0, 0, 1)", "white", "rgba(255, 255, 255, 1)"];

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

    //color picker. Both support custom colors. HOWEVER, config.fillColor supports any color format but config.backgroundColor NEEEEEDS rgba format           (config.fillColor also supports css colors. like "purple")
    //                                                                                                (because of opacity things :)
    //If you set config.backgroundColor to an unsupported value it will default to black
    fillColor: "blue",
    backgroundColor: "black",
    //config.flashColor: when site first loads this color will "flash" or appear as the background then fade
    //to disable simply set to the same as background color
    flashColor: "blue",
}

//===============================da code===============================//

if (colorList[colorList.indexOf(config.flashColor) + 1] !== "blue") {
    config.flashColor = colorList[colorList.indexOf(config.flashColor) + 1];
}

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
if (colorList[colorList.indexOf(config.fillColor) + 1] !== "blue") {
    config.fillColor = colorList[colorList.indexOf(config.fillColor) + 1];
}

if (colorList[colorList.indexOf(config.backgroundColor) + 1] !== "blue") {
    config.backgroundColor = colorList[colorList.indexOf(config.backgroundColor) + 1];
}

function draw() {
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
                ctx.fillStyle = config.fillColor;
            }
        } else {
            ctx.fillStyle = config.fillColor;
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
setInterval(draw, config.speed);


//  :D