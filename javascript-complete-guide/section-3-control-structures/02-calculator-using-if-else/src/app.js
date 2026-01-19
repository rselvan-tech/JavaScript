'use strict';
const defaultResult = 0;
let currentResult = defaultResult;
let logEntries = [];

function getUserInput() {
  return parseInt(userInput.value);
}

function writeOutputResult(operator, lastResult, userInput) {
  let description = `${lastResult} ${operator} ${userInput}`;
  outputResult(currentResult, description);
}

function writeToLog(operator, lastResult, userInput, result) {
  const logEntry = {
    operation: operator,
    lastResult: lastResult,
    input: userInput,
    result: result,
  };
  logEntries.push(logEntry);
  console.log(logEntries);
}

function calculateResult(operator) {
  let userInput = getUserInput();
  let lastResult = currentResult;
  let mathOperator;

  if (operator === 'ADD') {
    currentResult += userInput;
    mathOperator='+';
  } else if(operator === 'SUBTRACT') {
    currentResult -= userInput;
    mathOperator='-';
  } else if(operator === 'MULTIPLY') {
    currentResult *= userInput;
    mathOperator='*';
  } else if(operator === 'DIVIDE') {
    currentResult /= userInput;
    mathOperator='/';
  }
  writeOutputResult(mathOperator, lastResult, userInput);
  writeToLog(operator, lastResult, userInput, currentResult);
}

function add() {
  calculateResult('ADD');
}

function subtract() {
  calculateResult('SUBTRACT');
}

function multiply() {
  calculateResult('MULTIPLY');
}

function divide() {
  calculateResult('DIVIDE');
}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', divide);
