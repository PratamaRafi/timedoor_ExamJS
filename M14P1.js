const numbers = [100, 45, 71, 13, 55, 99, 24, 17, 88, 37];

const findNumberValue = 99;

function findNumber(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) {
      return `Found the number ${target} at index ${i}`;
    }
  }
  return `The number ${target} is not in the array`;
}

console.log(findNumber(numbers, findNumberValue));
console.log(findNumber(numbers, 88));
console.log(findNumber(numbers, 50));
