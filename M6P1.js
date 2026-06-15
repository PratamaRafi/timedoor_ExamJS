console.log(" MEETING 6 - FILL THE BLANK: CALCULATOR \n");

function simpleCalculator(num1, num2, operator) {
  console.log(`\nCalculation: ${num1} ${operator} ${num2}`);
  
  let result;
  
  // Use switch statement to determine the operation
  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
    case 'x': // Alternative for multiplication
      result = num1 * num2;
      break;
    case '/':
      // Handle division by zero using ternary operator
      result = num2 !== 0 ? num1 / num2 : "Error: Cannot divide by zero";
      break;
    case '%':
      result = num1 % num2;
      break;
    case '^':
      result = num1 ** num2;
      break;
    default:
      result = "Error: Invalid operator";
  }
  
  console.log(`Result: ${result}`);
  return result;
}


console.log(" TEST CASES ");

// Addition
console.log("\n--- Addition Tests ---");
simpleCalculator(10, 5, '+');
simpleCalculator(25, 15, '+');

// Subtraction
console.log("\n--- Subtraction Tests ---");
simpleCalculator(20, 8, '-');
simpleCalculator(10, 3, '-');

// Multiplication
console.log("\n--- Multiplication Tests ---");
simpleCalculator(7, 8, '*');
simpleCalculator(12, 5, 'x');

// Division
console.log("\n--- Division Tests ---");
simpleCalculator(20, 4, '/');
simpleCalculator(15, 3, '/');
simpleCalculator(10, 0, '/'); 

// Modulo (remainder)
console.log("\n--- Modulo Tests ---");
simpleCalculator(10, 3, '%');
simpleCalculator(20, 6, '%');

// Power/Exponent
console.log("\n--- Power Tests ---");
simpleCalculator(2, 3, '^');
simpleCalculator(5, 2, '^');

// Invalid operator
console.log("\n--- Invalid Operator Test ---");
simpleCalculator(10, 5, '&');




console.log("\n\n ADVANCED CALCULATOR WITH TERNARY OPERATORS \n");

function advancedCalculator(num1, num2, operator) {
  console.log(`Calculation: ${num1} ${operator} ${num2}`);
  
  // Using ternary operators to determine operation
  let result = 
    operator === '+' ? num1 + num2 :
    operator === '-' ? num1 - num2 :
    operator === '*' || operator === 'x' ? num1 * num2 :
    operator === '/' ? (num2 !== 0 ? num1 / num2 : "Error: Division by zero") :
    operator === '%' ? num1 % num2 :
    operator === '^' ? num1 ** num2 :
    "Error: Invalid operator";
  
  console.log(`Result: ${result}\n`);
  return result;
}

// Test advanced calculator
console.log("Testing Advanced Calculator:\n");
advancedCalculator(15, 3, '+');
advancedCalculator(25, 8, '-');
advancedCalculator(6, 7, '*');
advancedCalculator(30, 5, '/');
advancedCalculator(17, 5, '%');



console.log("\n CALCULATOR WITH VALIDATION \n");

function validateAndCalculate(num1, num2, operator) {
  // Validate inputs are numbers
  let isNum1Valid = typeof num1 === 'number' && !isNaN(num1);
  let isNum2Valid = typeof num2 === 'number' && !isNaN(num2);
  
  // Use ternary to check validity
  let validationMessage = isNum1Valid && isNum2Valid ? 
    "Valid inputs" : 
    "Invalid inputs";
  
  console.log(`Input: ${num1} ${operator} ${num2}`);
  console.log(`Validation: ${validationMessage}`);
  
  if (!isNum1Valid || !isNum2Valid) {
    console.log("Error: Both values must be numbers\n");
    return null;
  }
  
  let result;
  
  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      result = num2 !== 0 ? num1 / num2 : "Error: Cannot divide by zero";
      break;
    case '%':
      result = num1 % num2;
      break;
    default:
      result = "Error: Invalid operator";
  }
  
  console.log(`Result: ${result}\n`);
  return result;
}

// Test validated calculator
console.log("Testing Validated Calculator:\n");
validateAndCalculate(20, 4, '+');
validateAndCalculate(100, 25, '/');
validateAndCalculate("10", 5, '+'); // Invalid input



console.log("\n INTERACTIVE CALCULATOR SIMULATION \n");

class Calculator {
  constructor() {
    this.result = 0;
    this.history = [];
  }
  
  calculate(num1, num2, operator) {
    let result;
    
    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        result = num2 !== 0 ? num1 / num2 : "Error: Division by zero";
        break;
      case '%':
        result = num1 % num2;
        break;
      case '^':
        result = num1 ** num2;
        break;
      default:
        result = "Invalid operator";
    }
    
    this.result = typeof result === 'number' ? result : 0;
    
    // Record in history
    this.history.push({
      operation: `${num1} ${operator} ${num2}`,
      result: result
    });
    
    return result;
  }
  
  getResult() {
    return this.result;
  }
  
  getHistory() {
    return this.history;
  }
  
  clearHistory() {
    this.history = [];
  }
}

// Test Calculator class
console.log("Creating Calculator Instance...\n");
let calc = new Calculator();

console.log("Performing calculations:");
console.log("5 + 3 =", calc.calculate(5, 3, '+'));
console.log("10 - 4 =", calc.calculate(10, 4, '-'));
console.log("6 * 7 =", calc.calculate(6, 7, '*'));
console.log("20 / 4 =", calc.calculate(20, 4, '/'));
console.log("17 % 5 =", calc.calculate(17, 5, '%'));

console.log("\nCalculation History:");
calc.getHistory().forEach((item, index) => {
  console.log(`${index + 1}. ${item.operation} = ${item.result}`);
});



console.log("\n\n COMPREHENSIVE EXAMPLES \n");

// Example 1: Using switch with multiple cases
console.log("--- Example 1: Switch with Multiple Cases ---");
function getOperatorName(operator) {
  let name;
  
  switch (operator) {
    case '+':
      name = "Addition";
      break;
    case '-':
      name = "Subtraction";
      break;
    case '*':
      name = "Multiplication";
      break;
    case '/':
      name = "Division";
      break;
    case '%':
      name = "Modulo";
      break;
    case '^':
      name = "Power";
      break;
    default:
      name = "Unknown";
  }
  
  return name;
}

console.log(`'+' is ${getOperatorName('+')}`);
console.log(`'*' is ${getOperatorName('*')}`);
console.log(`'/' is ${getOperatorName('/')}`);

// Example 2: Ternary with nested conditions
console.log("\n--- Example 2: Nested Ternary ---");
function checkResult(result) {
  let message = result > 100 ? "Large number" : 
                result > 50 ? "Medium number" : 
                result > 0 ? "Small number" : 
                result === 0 ? "Zero" : 
                "Negative number";
  
  console.log(`Result: ${result} - ${message}`);
}

checkResult(150);
checkResult(75);
checkResult(25);
checkResult(0);
checkResult(-10);

// Example 3: Combining switch and ternary
console.log("\n--- Example 3: Switch + Ternary ---");
function performOperation(num1, num2, operator) {
  let result;
  
  switch (operator) {
    case '+':
    case 'add':
      result = num1 + num2;
      break;
    case '-':
    case 'subtract':
      result = num1 - num2;
      break;
    case '*':
    case 'multiply':
      result = num1 * num2;
      break;
    case '/':
    case 'divide':
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
      break;
    default:
      result = "Unknown operator";
  }
  
  // Use ternary to format output
  let formattedResult = typeof result === 'number' ? 
    result.toFixed(2) : 
    result;
  
  console.log(`${num1} ${operator} ${num2} = ${formattedResult}`);
  return result;
}

performOperation(10, 3, '+');
performOperation(10, 3, 'divide');
performOperation(25, 5, 'multiply');

