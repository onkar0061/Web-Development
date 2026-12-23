# Day 02 – Data Types and Operators

## 1. Data Types in JavaScript

Data types define the kind of value a variable stores.

### Primitive Data Types

1. **String** – Stores text.
   ```javascript
   let name = "Onkar";
   ```

2. **Number** – Stores integers and decimal numbers.
   ```javascript
   let age = 23;
   let height = 169.5;
   ```

3. **Boolean** – Stores `true` or `false`.
   ```javascript
   let isLearning = true;
   ```

4. **Undefined** – A variable declared without a value.
   ```javascript
   let course;
   ```

5. **Null** – Represents an intentional empty value.
   ```javascript
   let result = null;
   ```

6. **BigInt** – Stores very large integers.
   ```javascript
   let number = 14844654165497n;
   ```

7. **Symbol** – Creates a unique value.
   ```javascript
   let id = Symbol("id");
   ```

### Non-Primitive Data Types

**Object**
```javascript
let student = {
    name: "Onkar",
    age: 23,
    city: "Pune"
};

console.log(student.name);
```

**Array**
```javascript
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
console.log(fruits.length);
```

**Function**
```javascript
function greet() {
    console.log("Hello!");
}

greet();
```

## 2. typeof Operator

The `typeof` operator identifies the type of a value.

```javascript
console.log(typeof "Onkar"); // string
console.log(typeof 23);      // number
console.log(typeof true);    // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);    // object
```

**Important:** `typeof null` returns `"object"` because of a historical JavaScript behavior.

To check whether a value is an array:

```javascript
let languages = ["Python", "JavaScript", "SQL"];

console.log(Array.isArray(languages)); // true
```

## 3. JavaScript Operators

Operators perform operations on values and variables.

### Arithmetic Operators

| Operator | Meaning |
|---|---|
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `%` | Modulus (remainder) |
| `**` | Exponentiation |
| `++` | Increment by 1 |
| `--` | Decrement by 1 |

Example:
```javascript
let a = 17;
let b = 5;

console.log(a + b); // 22
console.log(a - b); // 12
console.log(a * b); // 85
console.log(a / b); // 3.4
console.log(a % b); // 2
console.log(2 ** 3); // 8
```

### Assignment Operators

Assignment operators assign or update variable values.

| Operator | Example | Equivalent |
|---|---|---|
| `=` | `x = 10` | Assign 10 |
| `+=` | `x += 5` | `x = x + 5` |
| `-=` | `x -= 5` | `x = x - 5` |
| `*=` | `x *= 2` | `x = x * 2` |
| `/=` | `x /= 2` | `x = x / 2` |
| `%=` | `x %= 3` | `x = x % 3` |
| `**=` | `x **= 2` | `x = x ** 2` |

Example:
```javascript
let x = 20;

x += 10;
console.log(x); // 30

x *= 2;
console.log(x); // 60
```

## 4. Important Points to Remember

- JavaScript is dynamically typed.
- Strings are written inside quotes.
- Arrays use zero-based indexing.
- Objects store data in key-value pairs.
- Functions are reusable blocks of code.
- `typeof` identifies data types.
- `Array.isArray()` checks whether a value is an array.
- `==` compares values with possible type conversion.
- `===` compares values and data types.
- Use meaningful variable names.

## 5. Interview Questions

**Q1. What is a data type?**

A data type defines the type of value stored in a variable.

**Q2. What are primitive data types?**

String, Number, Boolean, Undefined, Null, BigInt and Symbol.

**Q3. What is the difference between an array and an object?**

An array stores an ordered collection of values, while an object stores key-value pairs.

**Q4. What is the typeof operator?**

It identifies the data type of a value.

**Q5. What is the difference between `=` and `+=`?**

`=` assigns a value, while `+=` adds a value to the existing variable and updates it.

**Q6. What does the modulus operator do?**

It returns the remainder after division.

## 6. Summary

In Day 02, I learned JavaScript data types, variables, objects, arrays, functions, the typeof operator, and basic arithmetic and assignment operators.