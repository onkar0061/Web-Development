# JavaScript Day 4 – Revision Notes

## 1. What are Loops?

A loop is used to execute a block of code repeatedly until a specified condition is met.

JavaScript loops covered today:
- `for` loop
- `while` loop
- `for...of` loop

## 2. for Loop

A `for` loop is used when we know how many times we want to execute a block of code.

### Syntax

```javascript
for (initialization; condition; update) {
    // Code to execute
}
```

### Example

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

### Output

```text
1
2
3
4
5
```

### Important Points

- Initialization: Starting value.
- Condition: Checks whether the loop should continue.
- Update: Increases or decreases the counter.

## 3. while Loop

A `while` loop executes a block of code as long as the condition is true.

### Syntax

```javascript
while (condition) {
    // Code to execute
}
```

### Example

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

### Output

```text
1
2
3
4
5
```

### Important Points

- Initialize the variable before the loop.
- Check the condition.
- Update the variable inside the loop.
- Without updating the variable, an infinite loop may occur.

## 4. for...of Loop

A `for...of` loop is used to iterate over values in an iterable, such as an array.

### Syntax

```javascript
for (let value of array) {
    // Code to execute
}
```

### Example

```javascript
let fruits = ["Apple", "Mango", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}
```

### Output

```text
Apple
Mango
Banana
```

## 5. Nested Loops

A nested loop means placing one loop inside another loop.

### Example

```javascript
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i, j);
    }
}
```

The inner loop executes completely for every iteration of the outer loop.

## 6. Template Literals

Template literals use backticks (`` ` ``) and `${}` to insert variables or expressions into strings.

### Example

```javascript
let num = 5;
let i = 2;

console.log(`${num} x ${i} = ${num * i}`);
```

### Output

```text
5 x 2 = 10
```

## 7. Practical Exercise – Multiplication Tables 1–10

### Code

```javascript
let tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of tables) {
    console.log(`\nTable OF ${num}:`);

    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
```

### Concepts Used

- Arrays
- for...of loop
- Nested for loop
- Multiplication operator
- Template literals

## 8. Common Mistakes

1. Forgetting `i++` in a loop.
2. Writing an incorrect loop condition.
3. Forgetting to initialize the counter in a while loop.
4. Forgetting to update the counter inside a while loop.
5. Using incorrect variable names.
6. Forgetting backticks when using template literals.

## 9. Interview Questions and Answers

**Q1. What is a loop in JavaScript?**

A: A loop executes a block of code repeatedly while a condition is satisfied.

**Q2. What is a for loop?**

A: A for loop repeats code using initialization, condition and update.

**Q3. What is a while loop?**

A: A while loop executes code as long as its condition is true.

**Q4. What is a for...of loop?**

A: A for...of loop iterates over values of an iterable, such as an array.

**Q5. What is an infinite loop?**

A: An infinite loop is a loop that never stops because its terminating condition is never reached.

**Q6. What is a nested loop?**

A: A nested loop is a loop placed inside another loop.

**Q7. What does i++ mean?**

A: It increases the value of i by 1.

## 10. Quick Test

1. What is the purpose of a for loop?
2. What is the difference between for and while loops?
3. What is the purpose of for...of?
4. What is a nested loop?
5. What happens if you forget to update the counter in a while loop?
6. What are template literals?
7. Which loop did you use to generate multiplication tables from an array?

## 11. Day 4 Summary

Today I learned:

- for loop
- while loop
- for...of loop
- Nested loops
- Template literals
- Multiplication tables from 1 to 10

**Learning Outcome:** I can use JavaScript loops to repeat tasks and generate multiplication tables using arrays and nested loops.