# The Unconventional Calculator

## Lab Overview
A JavaScript-based calculator application demonstrating fundamental DOM manipulation, event handling, and core JavaScript concepts. This calculator performs basic arithmetic operations while maintaining a calculation history log for learning purposes.

## Prerequisites
- Basic understanding of HTML and CSS
- Web browser
- Text editor or IDE
- Basic knowledge of JavaScript syntax

## Lab Objective
- Build a functional calculator using vanilla JavaScript
- Understand DOM element selection and manipulation
- Implement event-driven programming with click handlers
- Practice working with functions and data structures
- Learn state management using variables and arrays


## Demo Application Structure
```
javascript-complete-guide/
└── section-2-basics/
    └── 01-calculator/
        ├── index.html           // Main HTML structure
        ├── src/
        │   ├── app.js          // Main application logic (all code updates here)
        │   └── vendor.js       // DOM element references and helper functions
        ├── styles/
        │   └── app.css         // Application styling
        └── README.md
```

## Demo Application Concepts

### 1. **Strict Mode**
```javascript
'use strict';
```
- Enables strict mode for better error checking
- Prevents common JavaScript pitfalls
- Makes debugging easier by catching silent errors

### 2. **State Management with Variables**
```javascript
const defaultResult = 0;
let currentResult = defaultResult;
let logEntries = [];
```
- `defaultResult`: Immutable starting value (const)
- `currentResult`: Mutable current calculation result (let)
- `logEntries`: Array storing calculation history as objects

### 3. **Input Handling Function**
```javascript
function getUserInput() {
  return parseInt(userInput.value);
}
```
- Retrieves user input from DOM element
- Converts string input to integer using `parseInt()`
- Returns numeric value for calculations
- `userInput` is defined in vendor.js for DOM access

### 4. **Display Update Function**
```javascript
function writeOutputResult(operator, lastResult, userInput) {
  let description = `${lastResult} ${operator} ${userInput}`;
  outputResult(currentResult, description);
}
```
- Creates human-readable calculation description
- Uses template literals for string interpolation
- Calls `outputResult()` from vendor.js to update DOM
- Shows both the formula and result to user

### 5. **Logging Function**
```javascript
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
```
- Creates structured log entry as JavaScript object
- Stores operation details: operation type, operands, and result
- Appends to `logEntries` array for history tracking
- Logs entire history to browser console for debugging

### 6. **Arithmetic Operation Functions**
Each operation follows the same pattern:

```javascript
function add() {
  let userInput = getUserInput();           // Get input value
  let lastResult = currentResult;            // Store previous result
  currentResult += userInput;                // Perform calculation
  writeOutputResult('+', lastResult, userInput);  // Update display
  writeToLog('ADD', lastResult, userInput, currentResult); // Log operation
}
```

**Pattern repeated for all operations:**
- **add()**: Addition using `+=` operator
- **subtract()**: Subtraction using `-=` operator
- **multiply()**: Multiplication using `*=` operator
- **divide()**: Division using `/=` operator

**Key concepts:**
- Store `lastResult` before calculation for display purposes
- Use compound assignment operators (`+=`, `-=`, `*=`, `/=`)
- Consistent parameter order for helper functions
- Upper-case operation names in logs (convention)

### 7. **Event Listeners**
```javascript
addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', divide);
```
- Attach click event handlers to calculator buttons
- Button references come from vendor.js
- Each button triggers its corresponding operation function
- Event-driven architecture separates UI from logic

### 8. **Separation of Concerns**
- **app.js**: Business logic (calculations, state management)
- **vendor.js**: DOM references and utility functions
- **index.html**: Structure and layout
- **app.css**: Presentation and styling

This separation makes code more maintainable and testable.

## Lab Instructions

### Step 1: Running the Program

1. **Clone the repository** (if not already done):
   ```bash
   git clone https://github.com/rselvantech/javascript.git
   cd javascript/javascript-complete-guide/section-2-basics/01-calculator
   ```

2. **Open in browser**:
   - Open `index.html`

3. **Open Developer Console**:
   - Press `F12` or 
   - right-click → "Inspect" → Console tab

### Step 2: Testing the Calculator

1. **Test Addition**:
   - Enter a number (e.g., 5) in the input field
   - Click the `+` button
   - Result should show: "Result: 5"
   - Current calculation shows: "0 + 5"
   - Check console for log entry

2. **Test Chained Operations**:
   - Enter 3, click `*` (multiply)
   - Result: 15, Display: "5 * 3"
   - Enter 2, click `-` (subtract)
   - Result: 13, Display: "15 - 2"
   - Verify console shows full operation history

3. **Verify Logging**:
   - Open browser console
   - Should see array of log entries
   - Each entry contains: operation, lastResult, input, result
   - Array grows with each calculation

4. **Test All Operations**:
   - Addition: 10 + 5 = 15
   - Subtraction: 15 - 3 = 12
   - Multiplication: 12 * 2 = 24
   - Division: 24 / 4 = 6

## Learnings

### Key Takeaways

1. **Event-Driven Programming**: Calculator responds to user clicks through event listeners, demonstrating asynchronous JavaScript behavior.

2. **State Management**: The `currentResult` variable acts as application state, persisting across operations and enabling chained calculations.

3. **Separation of Concerns**: Splitting code into app.js (logic) and vendor.js (DOM) makes the codebase more maintainable and testable.

4. **Data Logging**: The `logEntries` array demonstrates how to maintain operation history, useful for debugging and undo/redo features.

### Troubleshooting

**Issue: Calculator shows NaN (Not a Number)**
- **Cause**: Input field is empty or contains non-numeric characters
- **Solution**: Always enter a valid number before clicking operation buttons
- **Future Enhancement**: Add input validation in `getUserInput()` function

**Issue: Console not showing logs**
- **Cause**: Developer console not open or `console.log()` disabled
- **Solution**: Press F12 to open DevTools and navigate to Console tab
- **Check**: Look for any JavaScript errors that might prevent execution


### Next Steps

**Immediate Enhancements:**
- Add a "Clear" button to reset `currentResult` to 0
- Implement input validation to prevent NaN errors
- Add division by zero error handling

## 📸 Screenshot
![alt text](images/image.png)


