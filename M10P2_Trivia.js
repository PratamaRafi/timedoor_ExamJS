
const questions = [
  "What is the capital of Japan?",
  "What is the capital of France?",
  "What is the largest country in the world by area?",
  "Which country has the largest population?",
  "What is the capital of Australia?"
];

const answerKeys = [
  "tokyo",
  "paris",
  "russia",
  "china",
  "canberra"
];

let score = 0;

let questionCounter = 0;

const playerAnswers = [
  "tokyo",      
  "paris",      
  "russia",     
  "india",      
  "sydney"      
];


console.log("===== TRIVIA: COUNTRY THEME =====");
console.log("Each correct answer = 20 points\n");

while (questionCounter < questions.length) {
  let currentQuestion = questions[questionCounter];
  let correctAnswer   = answerKeys[questionCounter];
  let playerAnswer    = playerAnswers[questionCounter].toLowerCase();

  console.log(`Question ${questionCounter + 1}: ${currentQuestion}`);
  console.log(`Your answer: ${playerAnswer}`);
  if (playerAnswer === correctAnswer) {
    score += 20;
    console.log("✅ Correct! +20 points");
  } else {
    console.log(`❌ Wrong! Correct answer: ${correctAnswer}`);
  }

  console.log(`Score so far: ${score}\n`);

  questionCounter++;

}


console.log("===== GAME OVER =====");
console.log(`Final Score: ${score} / ${questions.length * 20}`);
console.log(`Correct answers: ${score / 20} / ${questions.length}`);

let grade;
if (score === 100) {
  grade = "Perfect! 🏆";
} else if (score >= 80) {
  grade = "Excellent! ⭐";
} else if (score >= 60) {
  grade = "Good job! 👍";
} else if (score >= 40) {
  grade = "Keep practicing! 📚";
} else {
  grade = "Better luck next time! 💪";
}

console.log(`Result: ${grade}`);
