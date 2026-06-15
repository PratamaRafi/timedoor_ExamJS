

// Data: days and hours played
let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
let hoursPlayed = [2, 2, 3, 3, 1, 4, 5];

// Limit per day
let timeLimit = 2;

// Variables to track total and exceeded count
let totalHours = 0;
let exceededCount = 0;

console.log("===== STEVE'S GAME TIME TRACKER =====\n");
console.log(`Daily time limit: ${timeLimit} hours\n`);

// Loop through each day
for (let i = 0; i < days.length; i++) {
  let day = days[i];
  let hours = hoursPlayed[i];

  totalHours += hours;

  if (hours > timeLimit) {
    exceededCount++;
    console.log(`${day}: ${hours} hours  ⚠️  Exceeded by ${hours - timeLimit} hour(s)`);
  } else {
    console.log(`${day}: ${hours} hours  ✅ Within limit`);
  }
}

// Display results
console.log("\n===== RESULT =====");
console.log(`Total time Steve spent playing: ${totalHours} hours`);
console.log(`Number of times he exceeded the limit: ${exceededCount} day(s)`);
