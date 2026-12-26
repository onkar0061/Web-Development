# JavaScript Day 06 – Revision Notes
## Topic: Numbers, Math Object & Type Conversion

---

## 1. Numbers in JavaScript

JavaScript uses the `number` data type for both integer and decimal values.

### Example

```javascript
let age = 23;
let price = 99.50;
let temperature = -5;

console.log(age);
console.log(price);
console.log(temperature);
```

### Arithmetic Operators

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | Addition | `10 + 5` | 15 |
| `-` | Subtraction | `10 - 5` | 5 |
| `*` | Multiplication | `10 * 5` | 50 |
| `/` | Division | `10 / 5` | 2 |
| `%` | Modulus | `10 % 3` | 1 |
| `**` | Exponentiation | `2 ** 3` | 8 |

### Important Points
- Numbers can be positive, negative or decimal.
- Arithmetic operators perform mathematical calculations.
- The `%` operator returns the remainder.

---

## 2. Math Object

The JavaScript `Math` object provides built-in methods for mathematical calculations.

### Important Math Methods

| Method | Description | Example | Result |
|---|---|---|---|
| `Math.round()` | Rounds to nearest integer | `Math.round(4.6)` | 5 |
| `Math.floor()` | Rounds down | `Math.floor(4.9)` | 4 |
| `Math.ceil()` | Rounds up | `Math.ceil(4.1)` | 5 |
| `Math.trunc()` | Removes decimal part | `Math.trunc(4.9)` | 4 |
| `Math.abs()` | Returns absolute value | `Math.abs(-10)` | 10 |
| `Math.max()` | Returns largest number | `Math.max(10,20,5)` | 20 |
| `Math.min()` | Returns smallest number | `Math.min(10,20,5)` | 5 |
| `Math.sqrt()` | Returns square root | `Math.sqrt(25)` | 5 |
| `Math.pow()` | Returns power | `Math.pow(2,3)` | 8 |

### Difference Between Round, Floor and Ceil

```javascript
console.log(Math.round(9.6)); // 10
console.log(Math.floor(9.6)); // 9
console.log(Math.ceil(9.6));  // 10
```

- `round()` – Nearest integer.
- `floor()` – Always rounds down.
- `ceil()` – Always rounds up.

---

## 3. Type Conversion

Type conversion means changing a value from one data type to another.

### Number()

Converts a value into a number.

```javascript
let price = "250";
let convertedPrice = Number(price);

console.log(convertedPrice);
console.log(typeof convertedPrice);
```

Output:
```text
250
number
```

### String()

Converts a value into a string.

```javascript
let age = 23;
let convertedAge = String(age);

console.log(convertedAge);
console.log(typeof convertedAge);
```

Output:
```text
23
string
```

### parseInt()

Converts a value into an integer.

```javascript
let value = "150.75";

console.log(parseInt(value));
```

Output:
```text
150
```

### parseFloat()

Converts a value into a decimal number.

```javascript
let value = "150.75";

console.log(parseFloat(value));
```

Output:
```text
150.75
```

### Difference Between Conversion Methods

| Method | Purpose | Example | Result |
|---|---|---|---|
| `Number()` | Converts into number | `Number("50")` | 50 |
| `String()` | Converts into string | `String(50)` | "50" |
| `parseInt()` | Extracts integer | `parseInt("50.75")` | 50 |
| `parseFloat()` | Extracts decimal | `parseFloat("50.75")` | 50.75 |

---

## 4. typeof Operator

The `typeof` operator tells us the data type of a value.

### Example

```javascript
let age = 23;
let name = "Onkar";
let price = 99.50;

console.log(typeof age);
console.log(typeof name);
console.log(typeof price);
```

Output:
```text
number
string
number
```

---

## 5. Practical Project – Simple Bill Calculator

### Project Description

Created a simple bill calculator using JavaScript.

### Code

```javascript
let productName = "Laptop";
console.log(`Product Name: ${productName}`);

let price = "50000";
console.log(`Price: ${price}`);

let quantity = "2";
console.log(`Quantity: ${quantity}`);

let convertedPrice = Number(price);
let convertQuantity = Number(quantity);

let totalAmount = convertedPrice * convertQuantity;
console.log(`Total Amount: ${totalAmount}`);

let discount = Math.round((totalAmount * 10) / 100);
console.log(`Discount (10%): ${discount}`);

let finalAmount = totalAmount - discount;
console.log(`Final Amount: ${finalAmount}`);
```

### Output

```text
Product Name: Laptop
Price: 50000
Quantity: 2
Total Amount: 100000
Discount (10%): 10000
Final Amount: 90000
```

### Concepts Used
1. Variables using `let`.
2. String and number data types.
3. Type conversion using `Number()`.
4. Multiplication operator.
5. Discount calculation.
6. `Math.round()` for rounding.
7. Subtraction operator.
8. Template literals for displaying output.

---

## 6. Common Mistakes

| Mistake | Correct Approach |
|---|---|
| Using `Math.round()` to round down | Use `Math.floor()` |
| Using `Math.round()` to round up | Use `Math.ceil()` |
| Performing calculations on numeric strings without conversion | Use `Number()` |
| Printing original value instead of converted value | Print the converted variable |
| Forgetting to declare variables | Use `let` or `const` |
| Confusing `parseInt()` and `parseFloat()` | Understand integer vs decimal conversion |

---

## 7. Interview Questions & Answers

**Q1. What is the number data type in JavaScript?**

Answer: JavaScript uses the `number` data type to store integers and decimal values.

**Q2. What is the Math object?**

Answer: Math is a built-in JavaScript object that provides methods for mathematical operations.

**Q3. What is the difference between Math.round() and Math.floor()?**

Answer: `Math.round()` rounds to the nearest integer, while `Math.floor()` always rounds down.

**Q4. What does Math.ceil() do?**

Answer: It rounds a number up to the nearest integer.

**Q5. What is type conversion?**

Answer: Type conversion means changing a value from one data type into another.

**Q6. What is the difference between Number() and String()?**

Answer: `Number()` converts a value into a number, while `String()` converts a value into a string.

**Q7. What is the difference between parseInt() and parseFloat()?**

Answer: `parseInt()` extracts an integer, while `parseFloat()` extracts a decimal number.

**Q8. What does typeof do?**

Answer: The `typeof` operator returns the data type of a value.

**Q9. What does Math.abs() do?**

Answer: It returns the absolute value of a number, removing its negative sign.

**Q10. What does Math.sqrt() do?**

Answer: It returns the square root of a number.

---

## 8. Quick Revision Test

Try answering without looking at the notes.

1. What is the output of `Math.round(7.8)`?
2. What is the output of `Math.floor(9.6)`?
3. What is the output of `Math.ceil(5.2)`?
4. What is the output of `Math.abs(-45)`?
5. What is the output of `Math.max(12,45,23,67)`?
6. What is the output of `Number("500")`?
7. What is the output of `parseInt("99.99")`?
8. What is the output of `parseFloat("75.50")`?
9. What does `typeof 250` return?
10. What is the purpose of `Math.round()` in the bill calculator?

---

## 9. Day 06 Summary

| Topic | Status |
|---|---|
| Numbers | Completed |
| Arithmetic Operators | Completed |
| Math Object | Completed |
| Type Conversion | Completed |
| typeof Operator | Completed |
| Simple Bill Calculator | Completed |

**Day 06 Status: COMPLETED**

**Main Learning Outcome:** Learned how to work with numbers, perform mathematical calculations, use built-in Math methods, convert data types and create a simple bill calculator.
