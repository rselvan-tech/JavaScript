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

function add() {
  let userInput = getUserInput();
  let lastResult = currentResult;
  currentResult += userInput;
  writeOutputResult('+', lastResult, userInput);
  writeToLog('ADD', lastResult, userInput, currentResult);
}

function subtract() {
  let userInput = getUserInput();
  let lastResult = currentResult;
  currentResult -= userInput;
  writeOutputResult('-', lastResult, userInput);
  writeToLog('SUBTRACT', lastResult, userInput, currentResult);
}

function multiply() {
  let userInput = getUserInput();
  let lastResult = currentResult;
  currentResult *= userInput;
  writeOutputResult('*', lastResult, userInput);
  writeToLog('MULTIPLY', lastResult, userInput, currentResult);
}

function divide() {
  let userInput = getUserInput();
  let lastResult = currentResult;
  currentResult /= userInput;
  writeOutputResult('/', lastResult, userInput);
  writeToLog('DIVIDE', lastResult, userInput, currentResult);
}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', divide);
