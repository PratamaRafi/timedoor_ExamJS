

// Outer loop: 3 platforms
for (let platform = 1; platform <= 3; platform++) {
  console.log(`/*Platform created ${platform}`);

  // Inner loop: 2 carrots per platform
  for (let carrot = 1; carrot <= 2; carrot++) {
    console.log(`--- Carrot ${carrot}`);
  }
}
