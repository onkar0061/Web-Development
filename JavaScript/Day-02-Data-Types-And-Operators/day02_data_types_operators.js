// ==================================
// Topic 1: Primitive Data Types
// ==================================

// Exercise 1 – Create Variables
let name = "Onkar";
let age = 23;
let islearningjs = true;
let course;
let abc = null;
let number = 14844654165497n;
let id1 = Symbol("id1");
let value1 = null;
let value2;


// Exercise 2 – Print Values
console.log(name);
console.log(age);
console.log(islearningjs);
console.log(course);
console.log(abc);
console.log(number);
console.log(id1);
console.log(value1);
console.log(value2);

// Exercise 3 – Identify Data Types
console.log(typeof name);
console.log(typeof age);
console.log(typeof islearningjs);
console.log(typeof course);
console.log(typeof abc);
console.log(typeof number);
console.log(typeof id1);
console.log(typeof value1);
console.log(typeof value2);

// ==================================
// Topic 2: Non-Primitive Data Types
// ==================================

// Exercise 1 – Student Object
let student = {
    "Name":"Onkar",
    "Age": 23,
    "City": "PUne",
    "College": "PGMCOE",
    "Course": "JavaScript"
}

console.log(student.Name);
console.log(student.Age);
console.log(student.City);
console.log(student.College);
console.log(student.Course);

// Exercise 2 – Update Object
student.Age = 24;
console.log(student.Age);

student.City = "Mumbai";
console.log(student.City);

// Exercise 3 – Fruits Array
let Fruits = ["Apple","Banana","Orange","Grapes","Mango"];
console.log(Fruits[0]);
console.log(Fruits[2]);
console.log(Fruits[4]);
console.log(Fruits.length);

// Exercise 4 – Update Array
Fruits[1] = "Mosambi";
console.log(Fruits);

// Exercise 5 – Greeting Function
function greet(){
    console.log("Hello Onkar, Welcome to JavaScript!")
}
greet();

// Exercise 6 – Function with Parameters
function introduce(name, city){
    console.log("My name is " + name + " and I live in " + city + ".");
}

introduce("Onkar", "Pune");

// ==================================
// Topic 3: typeof Operator
// ==================================

// Exercise 1 – Identify Data Types
let studentName = "Onkar";
console.log(typeof studentName);
let studentAge = 23;
console.log(typeof studentAge);
let height = 169.5;
console.log(typeof height);
let isLearning = true
console.log(typeof isLearning);
let college = null;
console.log(typeof college);
let courses;
console.log(typeof courses);

// Exercise 2 – Non-Primitive Types
let student2 = {
    "name":"rahul",
    "age":23,
    "course": "Python"
}
console.log(typeof student2)

let skills = ["Python","SQL","HTML","CSS"];
console.log(typeof skills)


function greet_morning(){
    console.log("Gud Mrng Onkar!")

}
console.log(typeof greet_morning)

// Exercise 3 – Array Checking

let languages =["Python", "JavaScript", "Java", "C", "C++"];
console.log(Array.isArray(languages));

// ==================================
// Topic 4: Arithmetic Operators
// ==================================

// Exercise 1 – Basic Calculations
let num1 = 25;
let num2 = 10;
console.log("Addition:",num1 + num2);
console.log("Subtraction:",num1 - num2);
console.log("Multiplication:",num1 * num2);
console.log("Division:",num1 / num2);

// Exercise 2 – Modulus
let a = 17;
let b = 5;
console.log(a % b);

// Exercise 3 – Exponentiation
console.log(2 ** 5);
console.log(5 ** 3);
console.log(10 ** 2);

// Exercise 4 – Increment and Decrement
let count = 10;
count ++;
console.log(count);

count --;
console.log(count)

// Exercise 5 – Total Shopping Bill
let product1 = 500;
let product2 = 300;
let product3 = 200;
console.log(product1 + product2 + product3);


// ==================================
// Topic 5: Assignment Operators
// ==================================

// Exercise 1 – Addition Assignment
let x = 20;
x += 10;
console.log(x);

// Exercise 2 – Subtraction Assignment
let y = 50;
y -= 15;
console.log(y);

//Exercise 3 – Multiplication Assignment 
let z = 10;
z *= 2;
console.log(z);

// Exercise 4 – Division Assignment
let c = 100;
c /= 5;
console.log(c);

// Exercise 5 – Modulus Assignment
let d = 29;
d %= 6;
console.log(d);

//  Exercise 6 – Exponentiation Assignment
let e = 3;
e **= 3;
console.log(e); 
