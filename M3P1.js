
console.log("MEETING 3 - CODE PRACTICE 1: OPERATORS AND EXPRESSION\n");

//variables
let steamWalletAmount = 50;        
let timesPerMonth = 3;            
let discountPerPurchase = 2;       


let walletBalance = steamWalletAmount * timesPerMonth;  
let discountBonus = discountPerPurchase * timesPerMonth; 


console.log("\nCalculation (discount reduces what he pays):");
let pricePerPurchase = steamWalletAmount - discountPerPurchase; 
let totalSpent = pricePerPurchase * timesPerMonth;
console.log(`Price per purchase: ${steamWalletAmount} - ${discountPerPurchase} = ${pricePerPurchase}`);
console.log(`Total for ${timesPerMonth} purchases: ${pricePerPurchase} × ${timesPerMonth} = ${totalSpent}`);

console.log("\nCorrect interpretation:");
let walletTopUp = steamWalletAmount * timesPerMonth;    
let discountReceived = discountPerPurchase * timesPerMonth; 
let actualPurchases = walletTopUp - discountReceived;    
console.log(`Wallet top-up: ${steamWalletAmount} × ${timesPerMonth} = ${walletTopUp}`);
console.log(`Total discount (deducted from purchases): ${discountPerPurchase} × ${timesPerMonth} = ${discountReceived}`);
console.log(`Actual purchases spent: ${walletTopUp} - ${discountReceived} = ${actualPurchases}`);

console.log("\n FINAL ANSWER");
console.log(`Steve's total purchases: $${actualPurchases}`);
console.log(`Matches expected result: ${actualPurchases === 144 ? '✅ YES' : '❌ NO'}`);

