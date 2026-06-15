

console.log(" MEETING 5 - CODE PRACTICE 2: 2D GAME POSITION \n");

// Function to determine player position based on x and y coordinates
function determinePlayerPosition(x, y) {
  console.log(`\nCoordinates: x = ${x}, y = ${y}`);
  
  let position = "";
  
  // Check conditions for each quadrant
  if (x > 0 && y > 0) {
    position = "top right";
    console.log("✓ x is positive, y is positive");
  } else if (x < 0 && y < 0) {
    position = "bottom left";
    console.log("✓ x is negative, y is negative");
  } else if (x > 0 && y < 0) {
    position = "bottom right";
    console.log("✓ x is positive, y is negative");
  } else if (x < 0 && y > 0) {
    position = "top left";
    console.log("✓ x is negative, y is positive");
  } else if (x === 0 && y > 0) {
    position = "top center";
    console.log("✓ x is zero, y is positive");
  } else if (x === 0 && y < 0) {
    position = "bottom center";
    console.log("✓ x is zero, y is negative");
  } else if (x > 0 && y === 0) {
    position = "middle right";
    console.log("✓ x is positive, y is zero");
  } else if (x < 0 && y === 0) {
    position = "middle left";
    console.log("✓ x is negative, y is zero");
  } else {
    position = "center";
    console.log("✓ x is zero, y is zero (center)");
  }
  
  console.log(`Player Position: ${position}`);
  return position;
}



console.log("= TEST CASES =");

// Test 1: Top Right (x positive, y positive)
console.log("\n Test 1: Top Right Quadrant ");
determinePlayerPosition(5, 5);

// Test 2: Bottom Left (x negative, y negative)
console.log("\n Test 2: Bottom Left Quadrant ");
determinePlayerPosition(-3, -4);

// Test 3: Bottom Right (x positive, y negative)
console.log("\n Test 3: Bottom Right Quadrant ");
determinePlayerPosition(6, -7);

// Test 4: Top Left (x negative, y positive)
console.log("\n Test 4: Top Left Quadrant ");
determinePlayerPosition(-8, 2);

// Test 5: Center (x zero, y zero)
console.log("\n Test 5: Center (Origin) ");
determinePlayerPosition(0, 0);

// Test 6: Top Center (x zero, y positive)
console.log("\n Test 6: Top Center ");
determinePlayerPosition(0, 5);

// Test 7: Bottom Center (x zero, y negative)
console.log("\n Test 7: Bottom Center ");
determinePlayerPosition(0, -5);

// Test 8: Middle Right (x positive, y zero)
console.log("\n Test 8: Middle Right ");
determinePlayerPosition(5, 0);

// Test 9: Middle Left (x negative, y zero)
console.log("\n Test 9: Middle Left ");
determinePlayerPosition(-5, 0);



console.log("\n\n= 2D COORDINATE SYSTEM VISUALIZATION =\n");

console.log("               y-axis (vertical)");
console.log("                   |");
console.log("       Top Left  |  Top Right");
console.log("       (-,+)     |     (+,+)");
console.log("                 |");
console.log("--   (-,0)    | (0,0) origin | (+,0)   -- x-axis (horizontal)");
console.log("                 |");
console.log("    Bottom Left  |  Bottom Right");
console.log("       (-,-)     |     (+,-)");
console.log("                 |");
console.log("               (0,-)\n");

console.log("Coordinate Mapping:");
console.log("  • (+, +) = Top Right");
console.log("  • (-, +) = Top Left");
console.log("  • (-, -) = Bottom Left");
console.log("  • (+, -) = Bottom Right");
console.log("  • (0, 0) = Center");



console.log("\n\n= ADVANCED: POSITION WITH DISTANCE FROM CENTER =\n");

function determinePositionWithDistance(x, y) {
  console.log(`\nCoordinates: x = ${x}, y = ${y}`);
  
  // Determine position
  let position = "";
  if (x > 0 && y > 0) {
    position = "top right";
  } else if (x < 0 && y < 0) {
    position = "bottom left";
  } else if (x > 0 && y < 0) {
    position = "bottom right";
  } else if (x < 0 && y > 0) {
    position = "top left";
  } else {
    position = "on axis or center";
  }
  
  // Calculate distance from center (origin)
  let distance = Math.sqrt(x * x + y * y);
  
  console.log(`Position: ${position}`);
  console.log(`Distance from center: ${distance.toFixed(2)} units`);
  
  return { position, distance };
}

// Test with distance calculation
console.log("\nTest 1: (3, 4)");
determinePositionWithDistance(3, 4);

console.log("\nTest 2: (-5, -12)");
determinePositionWithDistance(-5, -12);

console.log("\nTest 3: (8, -6)");
determinePositionWithDistance(8, -6);




console.log("\n\n= GAME SCENARIO =\n");

console.log("Steve is making a 2D game. He needs to determine player position");
console.log("for collision detection and game logic.\n");

// Simulate player movement
const playerPositions = [
  { x: 5, y: 5, action: "Starting position" },
  { x: -3, y: 8, action: "Moved to top left" },
  { x: -4, y: -6, action: "Moved to bottom left" },
  { x: 7, y: -3, action: "Moved to bottom right" },
  { x: 0, y: 0, action: "Returned to center" }
];

playerPositions.forEach((pos, index) => {
  console.log(` Player Movement ${index + 1}: ${pos.action} `);
  determinePlayerPosition(pos.x, pos.y);
});




console.log("\n\n= COMPREHENSIVE POSITION CHECKER =\n");

function getPositionInfo(x, y) {
  // Determine quadrant
  let quadrant = "";
  if (x > 0 && y > 0) quadrant = "Q1 (Top Right)";
  else if (x < 0 && y > 0) quadrant = "Q2 (Top Left)";
  else if (x < 0 && y < 0) quadrant = "Q3 (Bottom Left)";
  else if (x > 0 && y < 0) quadrant = "Q4 (Bottom Right)";
  else quadrant = "On Axis or Center";
  
  // Determine if in positive or negative region
  let xRegion = x > 0 ? "positive" : (x < 0 ? "negative" : "zero");
  let yRegion = y > 0 ? "positive" : (y < 0 ? "negative" : "zero");
  
  // Calculate distance
  let distance = Math.sqrt(x * x + y * y);
  
  return {
    coordinates: `(${x}, ${y})`,
    quadrant: quadrant,
    xAxis: xRegion,
    yAxis: yRegion,
    distance: distance.toFixed(2)
  };
}

// Display comprehensive info
console.log("Comprehensive Position Information:\n");

const testCoords = [[5, 5], [-3, 4], [-2, -6], [7, -3], [0, 0]];

testCoords.forEach(coords => {
  let info = getPositionInfo(coords[0], coords[1]);
  console.log(`Position: ${info.coordinates}`);
  console.log(`  Quadrant: ${info.quadrant}`);
  console.log(`  X-axis: ${info.xAxis}`);
  console.log(`  Y-axis: ${info.yAxis}`);
  console.log(`  Distance from center: ${info.distance} units\n`);
});


