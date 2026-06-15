
let operator = "+";    
let firstNumber = 4;   
let secondNumber = 6;  
let result;             

if (typeof firstNumber !== "number" || typeof secondNumber !== "number") {
  console.log("Error: Please enter valid numbers!");
} else {


  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    result = secondNumber !== 0 ? firstNumber / secondNumber : "Error: Cannot divide by zero";
  } else {
    result = "No operator selected";
  }


  console.log(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
}


console.log("\n===== ALL OPERATOR TESTS =====\n");

function calculate(firstNumber, operator, secondNumber) {
  if (typeof firstNumber !== "number" || typeof secondNumber !== "number") {
    console.log("Error: Please enter valid numbers!");
    return;
  }

  let result;

  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    result = secondNumber !== 0 ? firstNumber / secondNumber : "Error: Cannot divide by zero";
  } else {
    result = "No operator selected";
  }

  console.log(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
  return result;
}

// Test cases
calculate(4, "+", 6);     
calculate(10, "-", 3);    
calculate(5, "*", 8);     
calculate(20, "/", 4);    
calculate(10, "/", 0);    
calculate(7, "^", 2);     
