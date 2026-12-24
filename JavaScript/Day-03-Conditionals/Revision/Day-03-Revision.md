# JavaScript Day 03 – Conditionals

## 1. if Statement

**Definition:** Executes a block of code when a condition is true.

**Syntax:**
```javascript
if (condition) {
    // Code
}
```

**Example:**
```javascript
let marks = 75;

if (marks >= 35) {
    console.log("Passed");
}
```

## 2. if/else Statement

**Definition:** Executes one block when the condition is true and another when it is false.

**Syntax:**
```javascript
if (condition) {
    // True
} else {
    // False
}
```

**Example:**
```javascript
let age = 20;

if (age >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible to Vote");
}
```

## 3. switch Statement

**Definition:** Executes different code blocks depending on the matching case.

**Syntax:**
```javascript
switch (expression) {
    case value1:
        // Code
        break;

    default:
        // Default code
}
```

**Important points:**
- `case`: Checks a value.
- `break`: Stops execution from continuing into another case.
- `default`: Executes when no case matches.

## 4. Ternary Operator

**Definition:** A shorter alternative to if/else.

**Syntax:**
```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

**Example:**
```javascript
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

## 5. Logical AND Operator (&&)

**Definition:** Returns true when both conditions are true.

**Example:**
```javascript
let marks = 85;

if (marks >= 80 && marks <= 89) {
    console.log("Grade A");
}
```

## 6. Common Mistakes

- Use `&&` to check multiple conditions together, not the comma operator.
- Remember to use `break` in switch cases.
- Check boundary values carefully.
- Handle invalid input ranges.

## 7. Interview Questions

**Q1. What is an if statement?**

An if statement executes code when a condition is true.

**Q2. What is the difference between if and if/else?**

if executes code only when a condition is true. if/else also provides an alternative when the condition is false.

**Q3. What is a switch statement?**

It executes code based on matching cases.

**Q4. What is the ternary operator?**

It is a short form of if/else using `?` and `:`.

**Q5. What does && mean?**

It is the logical AND operator. Both conditions must be true.

## 8. Quick Test

1. Which statement is used to check multiple conditions?
2. What is the purpose of break in switch?
3. What is the default case?
4. What symbols are used in the ternary operator?
5. What does && mean?

## Summary

Today I learned:
- if statement
- if/else statement
- switch statement
- Ternary operator
- Logical AND (&&)
- Grade Calculator practical project