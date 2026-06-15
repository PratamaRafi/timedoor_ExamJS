
console.log("===== TASK 1: Print Name 20 Times =====\n");

for (let i = 1; i <= 20; i++) {
  console.log("I'm Steve");
}


console.log("\n===== TASK 2: Numbers 1 to 20 =====\n");

let sequence = "";
for (let i = 1; i <= 20; i++) {
  sequence += i + " ";
}
console.log(sequence.trim());


console.log("\n===== TASK 3: Multiples of 5 (5 to 100) =====\n");

let multiples = "";
for (let i = 5; i <= 100; i += 5) {
  multiples += i + " ";
}
console.log(multiples.trim());
