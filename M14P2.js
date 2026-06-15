function cmToMeter(cm) {
  let m = cm / 100;
  return `${cm} cm is ${m} meter`;
}

function cmToKilometer(cm) {
  let km = cm / 100000;
  return `${cm} cm is ${km} kilometer`;
}

function cmToMillimeter(cm) {
  let mm = cm * 10;
  return `${cm} cm is ${mm} millimeter`;
}

console.log(cmToMeter(100));
console.log(cmToMeter(250));

console.log(cmToKilometer(100000));
console.log(cmToKilometer(500));

console.log(cmToMillimeter(10));
console.log(cmToMillimeter(5));
