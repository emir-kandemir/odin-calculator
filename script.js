const add = function (firstNumber, secondNumber) {
  return firstNumber + secondNumber;
};

const subtract = function (firstNumber, secondNumber) {
  return firstNumber - secondNumber;
};

const multiply = function (firstNumber, secondNumber) {
  return firstNumber * secondNumber;
};

const divide = function (firstNumber, secondNumber) {
  return firstNumber / secondNumber;
};

let calcFirstNumber, calcOperator, calcSecondNumber, isEqualUsed;

isEqualUsed = false;
let isOperatorUsed = false;

const operate = function (firstNumber, secondNumber, operator) {
  switch (operator) {
    case '+':
      return add(firstNumber, secondNumber);
    case '-':
      return subtract(firstNumber, secondNumber);
    case 'x':
      return multiply(firstNumber, secondNumber);
    case '/':
      return divide(firstNumber, secondNumber);
  }
};

const calcScreen = document.getElementById('calc-screen');
const numberButtons = document.querySelectorAll('.numbers');
const operatorButtons = document.querySelectorAll('.operators');
const equalOperator = document.getElementById('equal-sign');
const clearButton = document.getElementById('clear');
const operationScreen = document.getElementById('operation-screen');

const resetCalculator = function () {
  calcScreen.textContent = '';
  calcFirstNumber = '';
  calcOperator = '';
  calcSecondNumber = '';
  isEqualUsed = false;
  isOperatorUsed = false;
  operationScreen.textContent = '';
};

const calculate = function () {
  if (calcOperator === '/' && +calcSecondNumber === 0) {
    resetCalculator();
    calcScreen.textContent = 'Cannot divide by zero!';
    isEqualUsed = true;
    return false;
  } else {
    const result = operate(+calcFirstNumber, +calcSecondNumber, calcOperator);
    calcScreen.textContent = Number(result.toFixed(4));
    return true;
  }
};

numberButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (isEqualUsed) {
      resetCalculator();
    }
    if (isOperatorUsed) {
      calcScreen.textContent = '';
      isOperatorUsed = false;
    }
    if (calcOperator) {
      calcScreen.textContent += button.textContent;
      calcSecondNumber = calcScreen.textContent;
    } else {
      calcScreen.textContent += button.textContent;
      calcFirstNumber = calcScreen.textContent;
    }
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (!calcFirstNumber) {
      return;
    }
    if (isEqualUsed) {
      calcFirstNumber = calcScreen.textContent;
      calcSecondNumber = '';
      isEqualUsed = false;
    }
    if (calcFirstNumber && calcOperator && calcSecondNumber) {
      if (!calculate()) {
        return;
      }
      calcFirstNumber = calcScreen.textContent;
      calcSecondNumber = '';
    }
    calcOperator = button.textContent;
    isOperatorUsed = true;
    operationScreen.textContent = `${calcFirstNumber} ${calcOperator}`;
  });
});

clearButton.addEventListener('click', resetCalculator);

equalOperator.addEventListener('click', () => {
  if (calcFirstNumber && calcOperator && calcSecondNumber) {
    if (calculate()) {
      operationScreen.textContent = `${calcFirstNumber} ${calcOperator} ${calcSecondNumber} =`;
    }
    isEqualUsed = true;
  }
});
