

const adjectives = ["happy", "brave", "clever", "swift", "bold", "bright", "calm", "dark", "eager", "fancy"];
const verbs      = ["run", "jump", "fly", "swim", "climb", "dance", "sing", "write", "draw", "code"];
const nouns      = ["cat", "dog", "bird", "lion", "tiger", "bear", "fox", "wolf"];
const numbers    = Math.floor(Math.random() * 6);
const randomLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

function toCamelCase(words) {
  return words
    .map((word, index) =>
      index === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

function generate(option) {
  let adjIndex = Math.floor(Math.random() * adjectives.length);
  let verbIndex = Math.floor(Math.random() * verbs.length);
  let nounIndex = Math.floor(Math.random() * nouns.length);
  let randomNum = Math.floor(Math.random() * 100);
  let randomLetter = randomLetters[Math.floor(Math.random() * randomLetters.length)];

  if (option === 1) {
    let usernameVar = toCamelCase([adjectives[adjIndex], verbs[verbIndex], nouns[nounIndex]]);
    console.log("Generated Username: " + usernameVar);
    return usernameVar;
  } else if (option === 2) {
    let passwordVar = verbs[verbIndex] + randomNum + randomLetter + nouns[nounIndex].toUpperCase();
    console.log("Generated Password: " + passwordVar);
    return passwordVar;
  } else {
    console.log("Invalid option. Please choose 1 (username) or 2 (password).");
  }
}

console.log("===== USERNAME & PASSWORD GENERATOR =====\n");

console.log("--- Generating Usernames (option 1) ---");
generate(1);
generate(1);
generate(1);

console.log("\n--- Generating Passwords (option 2) ---");
generate(2);
generate(2);
generate(2);

console.log("\n--- Do-While simulation (keep generating until option is 3) ---");
let condition = 1;
let count = 0;
do {
  generate(condition);
  condition = count < 2 ? 1 : count < 4 ? 2 : 3;
  count++;
} while (condition !== 3);

console.log("Stopped. condition is now 3.");
