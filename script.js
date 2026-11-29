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

let calcFirstNumber, calcOperator, calcSecondNumber, result, isEqualUsed;

isEqualUsed = false;

const operate = function (firstNumber, secondNumber, operator) {
  switch (operator) {
    case '+':
      return add(firstNumber, secondNumber);
    case '-':
      return subtract(firstNumber, secondNumber);
    case '*':
      return multiply(firstNumber, secondNumber);
    case '/':
      return divide(firstNumber, secondNumber);
  }
};

const calcScreen = document.getElementById('calc-screen');
const numberButtons = document.querySelectorAll('#numbers');
const operatorButtons = document.querySelectorAll('#operators');
const equalOperator = document.getElementById('equal-sign');
const clearButton = document.getElementById('clear');

numberButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (calcOperator) {
      calcScreen.textContent += button.textContent;
      calcSecondNumber = calcScreen.textContent;
      console.log(calcSecondNumber);
    } else {
      calcScreen.textContent += button.textContent;
      calcFirstNumber = calcScreen.textContent;
      console.log(calcFirstNumber);
    }
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    calcOperator = button.textContent;
    console.log(calcOperator);
    if (
      calcOperator === '+' ||
      calcOperator === '-' ||
      calcOperator === '/' ||
      calcOperator === '*'
    ) {
      calcScreen.textContent = '';
    }
  });
});

clearButton.addEventListener('click', () => {
  calcScreen.textContent = '';
  calcFirstNumber = '';
  calcOperator = '';
  calcSecondNumber = '';
  isEqualUsed = false;
  console.log(isEqualUsed);
});

equalOperator.addEventListener('click', () => {
  isEqualUsed = true;
  console.log(isEqualUsed);
  calcScreen.textContent = operate(
    +calcFirstNumber,
    +calcSecondNumber,
    calcOperator,
  );
  result = calcScreen.textContent;
  console.log(result);
});
