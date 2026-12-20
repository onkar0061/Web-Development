# JavaScript Day 01 – Revision Notes

## 1. Introduction to JavaScript

JavaScript is a programming language used to create interactive and dynamic websites.

### Uses of JavaScript

- Button click functionality
- Form validation
- Dropdown menus
- Dynamic website content
- Interactive web applications

### HTML vs CSS vs JavaScript

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Styling |
| JavaScript | Functionality |

---

## 2. Connecting JavaScript with HTML

JavaScript can be added to HTML in three ways:

### Internal JavaScript

JavaScript written inside the HTML document using the `<script>` tag.

```html
<script>
    console.log("Hello JavaScript");
</script>
```

### External JavaScript

JavaScript written in a separate `.js` file.

```html
<script src="script.js"></script>
```

### Inline JavaScript

JavaScript written directly inside an HTML element.

```html
<button onclick="alert('Hello')">Click Me</button>
```

External JavaScript is generally preferred for organizing larger projects.

---

## 3. Variables in JavaScript

Variables are containers used to store data.

JavaScript provides three variable declaration keywords:

- `var`
- `let`
- `const`

### A. var

The older way of declaring variables.

```javascript
var name = "Onkar";

console.log(name);
```

A `var` variable can be reassigned and redeclared in the same scope.

### B. let

Used when a variable's value needs to change.

```javascript
let course = "HTML";

course = "JavaScript";

console.log(course);
```

A `let` variable can be reassigned but cannot be redeclared in the same scope.

### C. const

Used when a variable should not be reassigned.

```javascript
const country = "India";

console.log(country);
```

A `const` variable cannot be reassigned or redeclared in the same scope.

Note: Objects and arrays declared with `const` can still have their contents modified.

### Difference Between var, let, and const

| Feature | var | let | const |
|---|---|---|---|
| Reassignment | Yes | Yes | No |
| Redeclaration in same scope | Yes | No | No |
| Block scope | No | Yes | Yes |
| Modern usage | Generally avoided | Yes | Yes |

**Important:** Prefer `const` by default and use `let` when reassignment is required.

---

## 4. console.log()

The `console.log()` method displays information in the browser console.

Syntax:

```javascript
console.log(value);
```

Example:

```javascript
let name = "Onkar";
let age = 23;

console.log(name);
console.log(age);
```

Output:

```text
Onkar
23
```

To open the browser console:

1. Open your HTML file in the browser.
2. Press F12.
3. Select the Console tab.

---

## 5. Basic Arithmetic Operators

JavaScript supports arithmetic operations.

| Operator | Operation | Example | Result |
|---|---|---|---|
| + | Addition | 50 + 30 | 80 |
| - | Subtraction | 50 - 30 | 20 |
| * | Multiplication | 50 * 30 | 1500 |
| / | Division | 50 / 30 | 1.6667 |

Example:

```javascript
let a = 50;
let b = 30;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
```

---

## 6. Practical Example

```javascript
var name = "Onkar";
console.log(name);

var city = "Pune";
console.log(city);

var qualification = "Graduate";
console.log(qualification);

var age = 23;
console.log(age);

let course = "HTML";
course = "JavaScript";
console.log(course);

const college = "JSPM";
console.log(college);

var a = 50;
var b = 30;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
```

### Expected Output

```text
Onkar
Pune
Graduate
23
JavaScript
JSPM
80
20
1500
1.6666666666666667
```

---

## 7. Common Mistakes

1. Using `const` and trying to reassign its value.
2. Forgetting quotation marks around string values.
3. Using `=` incorrectly when assigning values.
4. Misspelling variable names.
5. Forgetting to connect the external JavaScript file.
6. Confusing `let` and `const`.

---

## 8. Interview Questions and Answers

**Q1. What is JavaScript?**

JavaScript is a programming language used to create interactive and dynamic web pages.

**Q2. What is a variable?**

A variable is a named container used to store data.

**Q3. What are the three ways to declare variables in JavaScript?**

`var`, `let`, and `const`.

**Q4. What is the difference between let and const?**

`let` allows reassignment, whereas `const` does not allow reassignment.

**Q5. What is console.log()?**

It is a method used to display output in the browser console.

**Q6. How do you connect an external JavaScript file to HTML?**

Using the script tag:

```html
<script src="script.js"></script>
```

**Q7. Which variable declaration is preferred in modern JavaScript?**

`const` is preferred by default, while `let` is used when reassignment is needed.

**Q8. Can we redeclare a let variable in the same scope?**

No.

---

## 9. Quick Revision Test

1. What is JavaScript used for?
2. What is the difference between HTML, CSS, and JavaScript?
3. What is the purpose of `console.log()`?
4. Name the three variable declaration keywords.
5. Which keyword allows reassignment but not redeclaration in the same scope?
6. Can we reassign a const variable?
7. How do we connect an external JavaScript file?
8. What is the output of `20 + 30`?
9. What is the difference between `=` and `==`? 
10. Which keyword should generally be used when a variable's value will not change?

---

## 10. Summary

In Day 01, I learned:

- Introduction to JavaScript.
- Connecting JavaScript with HTML.
- Internal, external, and inline JavaScript.
- Variables using var, let, and const.
- Displaying output using console.log().
- Basic arithmetic operations.

**Day 01 Status: COMPLETED**