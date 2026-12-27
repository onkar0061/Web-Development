
# JavaScript Day 07 – Revision Notes

## 1. What is a Function?

A function is a reusable block of code that performs a specific task.

### Syntax

```javascript
function functionName() {
    // code
}

functionName();
```

### Example

```javascript
function greet() {
    console.log("Hello Onkar!");
}

greet();
```

Output:
Hello Onkar!

---

## 2. Function Declaration

A function declaration is a way to create a function using the `function` keyword.

### Syntax

```javascript
function greet() {
    console.log("Hello!");
}
```

A function executes when it is called.

---

## 3. Parameters and Arguments

**Parameters:** Variables written inside the function parentheses.

**Arguments:** Actual values passed when calling a function.

### Example

```javascript
function greet(name) {
    console.log(`Hello ${name}!`);
}

greet("Onkar");
```

Output:
Hello Onkar!

Here:
- `name` is a parameter.
- `"Onkar"` is an argument.

### Multiple Parameters

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

Output:
30

---

## 4. Default Parameters

Default parameters provide a default value when no argument is passed.

### Syntax

```javascript
function greet(name = "Guest") {
    console.log(`Hello ${name}!`);
}
```

### Example

```javascript
function welcomeUser(name = "Guest") {
    console.log(`Welcome ${name}!`);
}

welcomeUser("Onkar");
welcomeUser();
```

Output:
Welcome Onkar!
Welcome Guest!

---

## 5. Arrow Functions

Arrow functions provide another way to write functions using the `=>` operator.

### Syntax

```javascript
const functionName = (parameters) => {
    // code
};
```

### Example

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

Output:
30

### Short Arrow Function

When an arrow function contains only one expression, curly braces and `return` can be omitted.

```javascript
const multiply = (a, b) => a * b;

console.log(multiply(5, 4));
```

Output:
20

---

## 6. Return Statement

The `return` statement sends a value back from a function.

### Example

```javascript
function add(a, b) {
    return a + b;
}

let result = add(100, 50);

console.log(result);
```

Output:
150

### Difference Between console.log() and return

- `console.log()` displays information in the console.
- `return` sends a value back from the function.
- Returned values can be stored in variables and reused.

---

## 7. Practical Examples

### Example 1: Greeting Function

```javascript
function greetUser(name) {
    console.log(`Hello ${name}!`);
}

greetUser("Onkar");
```

### Example 2: Addition Function

```javascript
function addNumbers(a, b) {
    return a + b;
}

console.log(addNumbers(100, 50));
```

### Example 3: Default Value

```javascript
function welcomeUser(name = "Guest") {
    console.log(`Welcome ${name}!`);
}

welcomeUser("Onkar");
welcomeUser();
```

### Example 4: Square Using Arrow Function

```javascript
const calculateSquare = (a) => a * a;

console.log(calculateSquare(8));
```

### Example 5: Simple Interest

Formula:

SI = (P × R × T) / 100

```javascript
const calculateInterest = (p, r, t) => (p * r * t) / 100;

console.log(calculateInterest(10, 20, 50));
```

Output:
100

---

## 8. Common Mistakes

1. Forgetting to call a function.
2. Confusing parameters with arguments.
3. Forgetting to use `return` when a function needs to send back a value.
4. Forgetting the `=>` operator in arrow functions.
5. Forgetting to provide a default value correctly.
6. Using unnecessary variable assignments inside arrow functions.

---

## 9. Interview Questions and Answers

### Q1. What is a function?
A function is a reusable block of code that performs a specific task.

### Q2. What is a function declaration?
It is a way to create a function using the `function` keyword.

### Q3. What are parameters?
Parameters are variables defined inside a function's parentheses.

### Q4. What are arguments?
Arguments are actual values passed to a function when it is called.

### Q5. What are default parameters?
Default parameters provide default values when arguments are not supplied.

### Q6. What is an arrow function?
An arrow function is another way to write a function using the `=>` operator.

### Q7. What is the return statement?
The return statement sends a value back from a function.

### Q8. What is the difference between return and console.log()?
`return` sends a value back, whereas `console.log()` displays a value in the console.

### Q9. Can we call a function multiple times?
Yes, we can call a function multiple times.

### Q10. Can an arrow function have parameters?
Yes, arrow functions can accept one or multiple parameters.

---

## 10. Quick Test

1. What is a function?
2. What is the difference between parameters and arguments?
3. What is the purpose of the return statement?
4. What is an arrow function?
5. What happens when a default parameter is used?
6. What is the difference between return and console.log()?
7. Write a function to subtract two numbers.
8. Write an arrow function to calculate the cube of a number.

---

## 11. Day 07 Summary

Topics Completed:
- Function Declaration
- Parameters and Arguments
- Default Parameters
- Arrow Functions
- Return Statement
- Practical Exercises

**Day 07 Target:** Write functions independently.

**Status: Completed**
