// Day 05 - Strings

// 1. Template Literals

let firstName = "Onkar";
let lastName = "Davare";

console.log(`My name is ${firstName} ${lastName}`);

// 2. Common String Methods
let name = "  Onkar Davare  ";

// toUpperCase()
console.log(name.toUpperCase());

// toLowerCase()
console.log(name.toLowerCase());

// trim()
console.log(name.trim());

// charAt()
console.log(name.charAt(2));

// includes()
console.log(name.includes("Davare"));

// slice()
console.log(name.slice(2, 7));

// replace()
console.log(name.replace("Davare", "Patil"));

// length
console.log(name.length);
