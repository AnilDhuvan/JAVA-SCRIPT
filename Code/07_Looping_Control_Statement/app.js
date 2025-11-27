// For Loop Example
for (let i = 1; i <= 5; i++) {
  console.log("Number: " + i);
}

console.log("***While loop***");
// While Loop Example
let i = 1;
while (i <= 5) {
  console.log("While Loop: " + i);
  i++;
}

console.log("***Do_while Loop***");
// Do While Loop Example
let j = 1;
do {
  console.log("Do While Loop: " + j);
  j++;
} while (j <= 5);

console.log("nested Loop");
// Nested Loop Example
for (let i = 1; i <= 3; i++) {
  console.log("Outer Loop i = " + i);

  for (let j = 1; j <= 2; j++) {
    console.log("   Inner Loop j = " + j);
  }
}

// Backward Loop Example
for (let i = 5; i >= 1; i--) {
  console.log("Countdown: " + i);
}

// For of Example (Array)
let fruits = ["Apple", "Banana", "Mango"];
for (let fruit of fruits) {
  console.log("Fruit: " + fruit);
}

// For in Example (Object)
let student = { name: "Anil", age: 22, course: "JS" };

for (let key in student) {
  console.log(key + ": " + student[key]);
}

// Break Example
for (let i = 1; i <= 5; i++) {
  if (i === 3) break; // stop loop at 3
  console.log("Break Example: " + i);
}

// Continue Example
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue; // skip 3
  console.log("Continue Example: " + i);
}

// Switch Case Example
let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid Day");
}
