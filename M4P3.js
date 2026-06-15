console.log(" MEETING 4 - ARRAY OPERATIONS \n");

// Task 1
console.log(" TASK 1: SHOPPING LIST \n");

let shoppingList = ["Rice", "Wheat Bread", "Lowfat Yogurt", "Eggs", "Chicken", "Milk"];

console.log("Step 1: Original Shopping List");
console.log(shoppingList);


let importantToBuy = shoppingList[1]; 

console.log("\nStep 2: Extract Important Item to Buy");
console.log(`Important to buy: ${importantToBuy}`);


console.log("\nStep 3: Replace Lowfat Yogurt with Soy Milk");
shoppingList[2] = "Soy Milk"; 

console.log("Updated Shopping List:");
console.log(shoppingList);

let arrayLength = shoppingList.length;

console.log("\nStep 4: Array Length");
console.log(`Array length: ${arrayLength}`);
console.log(`The shopping list has ${arrayLength} items`);

console.log("\n--- Task 1 Summary ---");
console.log(`Final Shopping List: ${shoppingList}`);
console.log(`Important Item: ${importantToBuy}`);
console.log(`List Length: ${arrayLength}`);


 
// Task 2
console.log("\n\n= TASK 2: VACATION PLANS =\n");


let holidayPlans = ["Paris", "Tokyo", "Sydney", "New York"];

console.log("Step 1: Initial Holiday Plans");
console.log("Vacation destinations:");
console.log(holidayPlans);


console.log("\nStep 2: Add New Destinations");
console.log("Adding 'Bali' and 'Hokkaido' to the list...");

holidayPlans.push("Bali");
holidayPlans.push("Hokkaido");

console.log("Updated Holiday Plans:");
console.log(holidayPlans);

console.log("\n--- Task 2 Summary ---");
console.log(`Final Holiday Plans: ${holidayPlans}`);
console.log(`Total destinations: ${holidayPlans.length}`);

