// Function Declaration
function greets() {
  console.log("Hello Onkar!");
}

greets();

// Parameters and Arguments
function greet(name) {
  console.log(`Hello ${name}!`);
}

greet("Onkar");
greet("Rahul");

// Another example:
function add(a, b) {
  console.log(a + b);
}

add(5, 10);
add(20, 50);

// Default Values
function welcome(name = "Guest") {
  console.log(`Hello ${name}!`);
}
welcome("Onkar");
welcome();

// Arrow Functions
const multiply = (a, b) => a * b;
console.log(multiply(10, 20));
