

console.log("= MEETING 5 - CONDITIONAL LOGIC =\n");

// Task 1

console.log("= TASK 1: POSITIVE OR NEGATIVE NUMBER =\n");

function checkNumber(testNumber) {
  console.log(`Test number: ${testNumber}`);
  
  if (testNumber > 0) {
    console.log("Result: positive");
    return "positive";
  } else if (testNumber < 0) {
    console.log("Result: negative");
    return "negative";
  } else {
    console.log("Result: zero");
    return "zero";
  }
}

// Test cases
console.log("Test 1:");
checkNumber(-45);
console.log("\nTest 2:");
checkNumber(50.0);
console.log("\nTest 3:");
checkNumber(0);

// Task 2
console.log("\n\n= TASK 2: DRIVER'S LICENSE ELIGIBILITY =\n");

function checkDriverLicense(age) {
  console.log(`Test age: ${age}`);
  
  if (age >= 17) {
    console.log("Result: Eligible to get a driver's license");
    return true;
  } else {
    console.log("Result: Not eligible to get a driver's license");
    return false;
  }
}

// Test cases
console.log("Test 1 (age 8):");
checkDriverLicense(8);

console.log("\nTest 2 (age 17):");
checkDriverLicense(17);

console.log("\nTest 3 (age 20):");
checkDriverLicense(20);



// Task 3

console.log("\n\n= TASK 3: STUDENT GRADES =\n");

function determineGrade(score) {
  console.log(`Score: ${score}`);
  
  if (score >= 80) {
    console.log("Grade: A");
    return "A";
  } else if (score >= 78) {
    console.log("Grade: B");
    return "B";
  } else if (score >= 60) {
    console.log("Grade: C");
    return "C";
  } else {
    console.log("Grade: D (below that)");
    return "D";
  }
}

// Test cases
console.log("Test 1 (score 90):");
determineGrade(90);

console.log("\nTest 2 (score 78):");
determineGrade(78);

console.log("\nTest 3 (score 60):");
determineGrade(60);

console.log("\nTest 4 (score 50):");
determineGrade(50);


// Task 4
console.log("\n\n= TASK 4: TOTAL PAYMENT CALCULATION =\n");

function calculateTotalPayment(totalShopping, isMember) {
  console.log(`Total Shopping: ${totalShopping}`);
  console.log(`Member Status: ${isMember}`);
  
  let discountPercentage = 0;
  let discountAmount = 0;
  let finalPayment = 0;
  
  if (isMember) {
    // Members get 10% discount
    discountPercentage = 10;
    discountAmount = totalShopping * (discountPercentage / 100);
    finalPayment = totalShopping - discountAmount;
    console.log(`Discount: 10% (member discount)`);
  } else {
    // No discount for non-members
    discountPercentage = 0;
    discountAmount = 0;
    finalPayment = totalShopping;
    console.log(`Discount: No discount (non-member)`);
  }
  
  console.log(`Discount Amount: ${discountAmount}`);
  console.log(`Final Payment: ${finalPayment}`);
  console.log(`Using console.log(): ${finalPayment}`);
  
  return finalPayment;
}

// Test cases
console.log("Test 1 (Member with 300,000 purchase):");
calculateTotalPayment(300000, true);

console.log("\nTest 2 (Non-member with 300,000 purchase):");
calculateTotalPayment(300000, false);

console.log("\nTest 3 (Member with 500,000 purchase):");
calculateTotalPayment(500000, true);



// Task 5
console.log("\n\n= TASK 5: PLAYER CHARACTER SELECTION =\n");

function selectCharacter(playerChoice) {
  console.log(`Player Choice: ${playerChoice}`);
  
  let message = "";
  
  if (playerChoice === "Knight" || playerChoice === "knight") {
    message = "Welcome, Knight the here!";
    console.log(`Result: ${message}`);
    return message;
  } else if (playerChoice === "Wizard" || playerChoice === "wizard") {
    message = "Welcome, Wizard the witch!";
    console.log(`Result: ${message}`);
    return message;
  } else {
    message = "Invalid choice. Please choose Knight or Wizard.";
    console.log(`Result: ${message}`);
    return message;
  }
}

// Test cases
console.log("Test 1 (Choose Knight):");
selectCharacter("Knight");

console.log("\nTest 2 (Choose Wizard):");
selectCharacter("Wizard");

console.log("\nTest 3 (Choose knight - lowercase):");
selectCharacter("knight");

console.log("\nTest 4 (Invalid choice):");
selectCharacter("Archer");

