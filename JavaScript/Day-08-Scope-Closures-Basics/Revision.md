# Day 08 – Scope and Closures Basics (Revision Notes)

## 1. What is Scope?

Scope determines where a variable can be accessed or used in JavaScript.

JavaScript has three basic types of scope:

1. Global Scope
2. Function Scope
3. Block Scope

## 2. Global Scope

A variable declared outside all functions and blocks has global scope.

### Example

```javascript
let userName = "Onkar";

function welcomeUser() {
    console.log(`Welcome ${userName}`);
}

welcomeUser();
console.log(userName);
```

**Output:**
```text
Welcome Onkar
Onkar
```

**Remember:**
- Global variables can be accessed inside functions.
- They can also be accessed outside functions.

## 3. Function Scope

A variable declared inside a function can only be accessed within that function.

### Example

```javascript
function showUser() {
    let userName = "Onkar";

    console.log(`Username: ${userName}`);
}

showUser();
```

**Output:**
```text
Username: Onkar
```

**Remember:**
- Variables declared inside a function have function scope.
- They cannot be accessed outside that function.

## 4. Block Scope

A variable declared using `let` or `const` inside a block `{ }` can only be accessed within that block.

### Example

```javascript
{
    let age = 23;
    const city = "Pune";

    console.log(`Age: ${age}`);
    console.log(`City: ${city}`);
}
```

**Output:**
```text
Age: 23
City: Pune
```

**Remember:**
- `let` follows block scope.
- `const` follows block scope.
- Variables cannot be accessed outside their block.

## 5. Closures Basics

A closure happens when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing.

### Example

```javascript
function outerFunction() {
    let message = "Hello Onkar";

    function innerFunction() {
        console.log(message);
    }

    innerFunction();
}

outerFunction();
```

**Output:**
```text
Hello Onkar
```

**Remember:**
- Inner functions can access outer function variables.
- Closures preserve access to outer variables.
- Closures are useful for maintaining private data.

## 6. Practical Exercise – Counter Closure

### Code

```javascript
function createCounter() {
    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }

    return increment;
}

let counter = createCounter();

counter();
counter();
counter();
```

**Output:**
```text
1
2
3
```

### How It Works

1. `createCounter()` creates a variable named `count`.
2. `increment()` increases the count by 1.
3. `return increment` returns the inner function.
4. `counter` stores the returned function.
5. Each call remembers the previous value of `count`.

## 7. Important Syntax

| Syntax | Purpose |
|---|---|
| `let name = "Onkar";` | Declare a variable |
| `function test() {}` | Declare a function |
| `{ }` | Define a block |
| `count++` | Increase value by 1 |
| `return increment;` | Return a function |
| `counter()` | Execute the returned function |

## 8. Common Mistakes

1. Trying to access function-scoped variables outside their function.
2. Trying to access block-scoped variables outside their block.
3. Forgetting to call a function.
4. Writing `return increment()` instead of `return increment` when returning the function itself.
5. Forgetting that closures retain access to outer variables.

## 9. Interview Questions and Answers

**Q1. What is Scope in JavaScript?**

Scope determines where variables can be accessed in a program.

**Q2. What is Global Scope?**

A variable declared outside functions and blocks has global scope.

**Q3. What is Function Scope?**

Variables declared inside a function are accessible only within that function.

**Q4. What is Block Scope?**

Variables declared using `let` and `const` inside a block are accessible only within that block.

**Q5. What is a Closure?**

A closure is a function that remembers and accesses variables from its outer lexical scope.

**Q6. Why are closures useful?**

Closures help maintain private data and preserve variables between function calls.

**Q7. What does `return increment` do?**

It returns the function itself instead of executing it immediately.

## 10. Quick Revision Test

1. What is scope?
2. Name three types of scope.
3. What is the difference between function scope and block scope?
4. What is a closure?
5. What does `count++` do?
6. What is the difference between `return increment` and `return increment()`?

## 11. Day 08 Summary

Today I learned:

- Global Scope
- Function Scope
- Block Scope
- Closures Basics
- Counter Closure Practical Exercise

**Learning Target:** Understand Scope.

**Status:** Completed ✅