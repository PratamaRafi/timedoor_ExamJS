function rectangleArea(length, width) {
  return length * width;
}

function rectanglePerimeter(length, width) {
  return 2 * (length + width);
}

function squareArea(side) {
  return side * side;
}

function squarePerimeter(side) {
  return 4 * side;
}

function calculateRectangle(length, width) {
  let area = rectangleArea(length, width);
  let perimeter = rectanglePerimeter(length, width);
  console.log("--- Rectangle ---");
  console.log("Length   : " + length);
  console.log("Width    : " + width);
  console.log("Area     : " + area);
  console.log("Perimeter: " + perimeter);
}

function calculateSquare(side) {
  let area = squareArea(side);
  let perimeter = squarePerimeter(side);
  console.log("--- Square ---");
  console.log("Side     : " + side);
  console.log("Area     : " + area);
  console.log("Perimeter: " + perimeter);
}

calculateRectangle(10, 5);
console.log("");
calculateSquare(7);
