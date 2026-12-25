window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.matches('textarea, select, [contenteditable], input:not([type="number"])')) return;

    const card = document.getElementById('card');
    const alert = document.getElementById('alert');
    if (e.key.toLowerCase() === "h") {
        e.preventDefault();
        editorVisible = !editorVisible;
        card.style.visibility = editorVisible ? 'visible' : 'hidden';
        if (!editorVisible) document.activeElement.blur();
    } else if (e.key.toLowerCase() === "escape") {
        if (editorVisible === false) {
            editorVisible = true;
            card.style.visibility = 'visible';
        }
    } else if (!editorVisible && e.key.length === 1){
        alert.style.visibility = 'visible';
        setTimeout(() => {alert.style.visibility = 'hidden';}, 1500);
    }
})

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
            setSpeed(config.speed);
            setButtons();
            restartMatrix();
        }
    })
}

const drawSizeInput = document.getElementById('drawSizeInput');
if (drawSizeInput) {
    drawSizeInput.addEventListener('input', () => {
        drawSizeInput.value = drawSizeInput.value.replace(/[^0-9]/g, '');
    });
    drawSizeInput.addEventListener('change', () => {
        const n = Number(drawSizeInput.value);
        if (!n || n < MIN) {
            drawSizeInput.value = config.drawSize;
        } else {
            config.drawSize = n;
            setButtons();
            restartMatrix();
        }
    })
}

const segSizeInput = document.getElementById('segSizeInput');
if (segSizeInput) {
    segSizeInput.addEventListener('input', () => {
        segSizeInput.value = segSizeInput.value.replace(/[^0-9]/g, '');
    });
    segSizeInput.addEventListener('change', () => {
        const n = Number(segSizeInput.value);
        if (!n || n < MIN) {
            segSizeInput.value = config.segmentSize;
        } else {
            config.segmentSize = n;
            setButtons();
            restartMatrix();
        }
    })
}

const maxFontSizeInput = document.getElementById('maxFontSizeInput');
if (maxFontSizeInput) {
    maxFontSizeInput.addEventListener('input', () => {
        maxFontSizeInput.value = maxFontSizeInput.value.replace(/[^0-9]/g, '');
    });
    maxFontSizeInput.addEventListener('change', () => {
        const n = Number(maxFontSizeInput.value);
        if (!n || n < config.minFontSize || n < MIN) {
            maxFontSizeInput.value = config.maxFontSize;
        } else {
            config.maxFontSize = n;
            setButtons();
            restartMatrix();
        }
    })
}

const minFontSizeInput = document.getElementById('minFontSizeInput');
if (minFontSizeInput) {
    minFontSizeInput.addEventListener('input', () => {
        minFontSizeInput.value = minFontSizeInput.value.replace(/[^0-9]/g, '');
    });
    minFontSizeInput.addEventListener('change', () => {
        const n = Number(minFontSizeInput.value);
        if (!n || n > config.maxFontSize || n < MIN) {
            minFontSizeInput.value = config.minFontSize;
        } else {
            config.minFontSize = n;
            setButtons();
            restartMatrix();
        }
    })
}

const colorInput = document.getElementById('colorInput');
if (colorInput) {
    colorInput.addEventListener('change', () => {
        if (!CSS.supports('color', colorInput.value)) {
            colorInput.value = config.color;
            colorInput.style.color = 'rgb(255, 9, 0)';
            setTimeout(() => {
                colorInput.style.color = 'rgb(0, 255, 9)';
            }, 200);
        } else {
            config.color = colorInput.value;
            setButtons();
            restartMatrix();
        }
    })
}

const backgroundColorInput = document.getElementById('backgroundColorInput');
if (backgroundColorInput) {
    backgroundColorInput.addEventListener('change', () => {
        if (!CSS.supports('color', backgroundColorInput.value)) {
            backgroundColorInput.value = config.backgroundColor;
            backgroundColorInput.style.color = 'rgb(255, 9, 0)';
            setTimeout(() => {
                backgroundColorInput.style.color = 'rgb(0, 255, 9)';
            }, 200);
        } else {
            config.backgroundColor = backgroundColorInput.value;
            setButtons();
            restartMatrix();
        }
    })
}

const letterSetInput = document.getElementById('letterSetInput');
if (letterSetInput) {
    letterSetInput.addEventListener('change', () => {
        if (letterSetInput.value.trim() !== "") {
            config.letterSet = letterSetInput.value.trim();
        } else {
            config.letterSet = "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv~`!@#$%^&*()_-+={[}]|:;<,>.?/123456789";
            letterSetInput.value = "Default";
            letterSetInput.style.color = 'rgb(255, 9, 0)';
            setTimeout(() => {
                letterSetInput.style.color = 'rgb(0, 255, 9)';
            }, 200);
        }
        if (config.drawType === 1) {
            setButtons();
            restartMatrix();
        }
    })
}

function drawTypeButton() {
    config.drawType += 1;
    if (config.drawType === 1) {
        //setupText();
    }
    setButtons();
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

function scanlinesButton() {
    switch (config.scanlines) {
        case true:
            config.scanlines = false;
            break;
        case false:
            config.scanlines = true;
            break;
    }
    setButtons();
    restartMatrix();
}

function setButtons() {
    const drawTypeButton = document.getElementById('drawType');
    const initialSweepButton = document.getElementById('initialSweep');
    const solidLinesButton = document.getElementById('solidLines');
    const scanlinesButton = document.getElementById('scanlinesButton');

    if (drawTypeButton) {
        if (config.drawType >= 4) {
            config.drawType = 1;
            //setupText();
        }
        switch (config.drawType) {
            case 1:
                drawTypeButton.innerHTML = '<span class="altText">Text</span>';
                break;
            case 2:
                drawTypeButton.innerHTML = '<span class="altText">Square</span>';
                break;
            case 3:
                drawTypeButton.innerHTML = '<span class="altText">Circles</span>';
                break;
        }
    }

    if (initialSweepButton) {
        if (config.initialSweep === true) {
            initialSweepButton.innerHTML = '<span class="altText">' + 'Yes' + '</span>';
        } else {
            initialSweepButton.innerHTML = '<span class="altText" style="color: rgb(255, 9, 0)">' + 'No' + '</span>';
        }
    }

    if (solidLinesButton) {
        if (config.isSolidLines === true) {
            solidLinesButton.innerHTML = '<span class="altText">' + 'Yes' + '</span>';
        } else {
            solidLinesButton.innerHTML = '<span class="altText" style ="color: rgb(255, 9, 0)">' + 'No' + '</span>';
        }
    }

    if (scanlinesButton) {
        if (config.scanlines === true) {
            scanlinesButton.innerHTML = '<span class="altText">' + 'Yes' + '</span>';
        } else {
            scanlinesButton.innerHTML = '<span class="altText" style ="color: rgb(255, 9, 0)">' + 'No' + '</span>';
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

    if (letterSetInput) {
        if (config.letterSet === "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv~`!@#$%^&*()_-+={[}]|:;<,>.?/123456789") {
            letterSetInput.value = "Default";
        } else {
            letterSetInput.value = config.letterSet;
        }
    }
    localStorage.setItem('matrixConfig', JSON.stringify(config));
}
setButtons();