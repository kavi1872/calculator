let currentInput = '';
let operator = '';
let firstValue = null;
const resultDisplay = document.getElementById('res');
const clickSound = document.getElementById('clickSound');

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function append(num) {
    playSound();
    currentInput += num;
    resultDisplay.value = currentInput;
}

function operate(op) {
    playSound();
    if (currentInput === '') return;
    firstValue = parseFloat(currentInput);
    operator = op;
    currentInput = '';
}

function calculate() {
    playSound();
    if (firstValue === null || currentInput === '') return;
    let secondValue = parseFloat(currentInput);
    let result = 0;
    switch (operator) {
        case '+':
            result = firstValue + secondValue;
            break;
        case '-':
            result = firstValue - secondValue;
            break;
        case '*':
            result = firstValue * secondValue;
            break;
        case '/':
            result = secondValue !== 0 ? firstValue / secondValue : 'Error';
            break;
    }
    resultDisplay.value = result;
    currentInput = result.toString();
    firstValue = null;
    operator = '';
}

function clearresult() {
    playSound();
    currentInput = '';
    firstValue = null;
    operator = '';
    resultDisplay.value = '';
}