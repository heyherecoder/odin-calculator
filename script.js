// Basic math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error: ÷0!";
  return a / b;
}

// Operate function
function operate(operator, num1, num2) {
  switch (operator) {
    case '+': return add(num1, num2);
    case '-': return subtract(num1, num2);
    case '*': return multiply(num1, num2);
    case '/': return divide(num1, num2);
    default: return null;
  }
}

// Variables
const display = document.getElementById('display');
let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let shouldResetDisplay = false;

// Button logic
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (!isNaN(value) || value === '.') {
      inputDigit(value);
    } else if (['+', '-', '*', '/'].includes(value)) {
      chooseOperator(value);
    } else if (value === '=') {
      evaluate();
    } else if (value === 'C') {
      clear();
    } else if (value === '⌫') {
      backspace();
    }
  });
});

function inputDigit(digit) {
  if (shouldResetDisplay) {
    display.textContent = '';
    shouldResetDisplay = false;
  }
  if (digit === '.' && display.textContent.includes('.')) return;
  if (display.textContent === '0' && digit !== '.') {
    display.textContent = digit;
  } else {
    display.textContent += digit;
  }
}

function chooseOperator(op) {
  if (currentOperator !== null) evaluate();
  firstNumber = display.textContent;
  currentOperator = op;
  shouldResetDisplay = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondNumber = display.textContent;
  const result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
  display.textContent = (typeof result === "number") ? Math.round(result * 1000) / 1000 : result;
  firstNumber = display.textContent;
  secondNumber = '';
  currentOperator = null;
}

function clear() {
  display.textContent = '0';
  firstNumber = '';
  secondNumber = '';
  currentOperator = null;
}

function backspace() {
  display.textContent = display.textContent.slice(0, -1) || '0';
}

// Keyboard support
window.addEventListener('keydown', (e) => {
  if (!isNaN(e.key) || e.key === '.') inputDigit(e.key);
  if (['+', '-', '*', '/'].includes(e.key)) chooseOperator(e.key);
  if (e.key === 'Enter' || e.key === '=') evaluate();
  if (e.key === 'Backspace') backspace();
  if (e.key.toLowerCase() === 'c') clear();
});