// script.js
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
const equals = document.getElementById('equals');
const clear = document.getElementById('clear');
const del = document.getElementById('delete');

let expression = '';

function updateDisplay(value) {
    display.value = value;
}

function appendToExpression(value) {
    expression += value;
    updateDisplay(expression);
}

function clearDisplay() {
    expression = '';
    updateDisplay('');
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay(expression);
}

function calculate() {
    try {
        // Sanitize and evaluate
        const result = eval(expression);
        if (result === Infinity || result === -Infinity || isNaN(result)) {
            throw new Error('Invalid calculation');
        }
        updateDisplay(result);
        expression = result.toString();
    } catch (e) {
        updateDisplay('Error');
        expression = '';
    }
}

// Button click handler
buttons.forEach(button => {
    const key = button.getAttribute('data-key');
    if (key) {
        button.addEventListener('click', () => appendToExpression(key));
    }
});

equals.addEventListener('click', calculate);
clear.addEventListener('click', clearDisplay);
del.addEventListener('click', deleteLast);

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if ((/\d/).test(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendToExpression(key);
    } else if (key === 'Enter') {
        e.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});