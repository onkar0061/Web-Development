# Day 09 – JavaScript Arrays and Array Methods Revision

## 1. What is an Array?

An array is a data structure used to store multiple values in a single variable.

### Syntax

```javascript
let arrayName = [value1, value2, value3];
```

### Example

```javascript
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);
```

Output:

```text
["Apple", "Banana", "Mango"]
```

### Important Points

- Arrays store multiple values.
- Array indexing starts from `0`.
- Arrays can store different data types.
- Array elements can be accessed and updated using indexes.

---

## 2. Array Indexing

Array indexing is used to access individual elements.

### Example

```javascript
let marks = [70, 80, 90, 95];

console.log(marks[0]); // 70
console.log(marks[1]); // 80
console.log(marks[2]); // 90
console.log(marks[3]); // 95
```

### Array Length

The `length` property returns the total number of elements.

```javascript
console.log(marks.length); // 4
```

### Accessing the Last Element

```javascript
console.log(marks[marks.length - 1]);
```

### Updating an Element

```javascript
marks[0] = 100;

console.log(marks);
```

Output:

```text
[100, 80, 90, 95]
```

---

## 3. push() Method

### Definition

The `push()` method adds one or more elements at the end of an array.

### Syntax

```javascript
array.push(element);
```

### Example

```javascript
let numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers);
```

Output:

```text
[10, 20, 30, 40]
```

### Important Points

- Adds elements at the end.
- Modifies the original array.
- Returns the new array length.

---

## 4. pop() Method

### Definition

The `pop()` method removes the last element from an array.

### Syntax

```javascript
array.pop();
```

### Example

```javascript
let numbers = [10, 20, 30];

let removedNumber = numbers.pop();

console.log(removedNumber);
console.log(numbers);
```

Output:

```text
30
[10, 20]
```

### Important Points

- Removes the last element.
- Modifies the original array.
- Returns the removed element.

---

## 5. shift() Method

### Definition

The `shift()` method removes the first element from an array.

### Syntax

```javascript
array.shift();
```

### Example

```javascript
let numbers = [10, 20, 30];

let removedNumber = numbers.shift();

console.log(removedNumber);
console.log(numbers);
```

Output:

```text
10
[20, 30]
```

### Important Points

- Removes the first element.
- Modifies the original array.
- Returns the removed element.

---

## 6. unshift() Method

### Definition

The `unshift()` method adds one or more elements at the beginning of an array.

### Syntax

```javascript
array.unshift(element);
```

### Example

```javascript
let numbers = [20, 30];

numbers.unshift(10);

console.log(numbers);
```

Output:

```text
[10, 20, 30]
```

### Important Points

- Adds elements at the beginning.
- Modifies the original array.
- Returns the new array length.

---

## 7. map() Method

### Definition

The `map()` method creates a new array by performing an operation on every element of the original array.

### Syntax

```javascript
let newArray = array.map((element) => {
    return newValue;
});
```

### Example

```javascript
let marks = [40, 50, 60];

let bonusMarks = marks.map((mark) => mark + 5);

console.log(bonusMarks);
console.log(marks);
```

Output:

```text
[45, 55, 65]
[40, 50, 60]
```

### Important Points

- Processes every element.
- Returns a new array.
- Does not modify the original array when used normally.
- Useful for transforming array elements.

---

## 8. filter() Method

### Definition

The `filter()` method creates a new array containing only the elements that satisfy a specified condition.

### Syntax

```javascript
let newArray = array.filter((element) => condition);
```

### Example

```javascript
let marks = [35, 45, 60, 25, 80, 90];

let passedMarks = marks.filter((mark) => mark >= 40);

console.log(passedMarks);
```

Output:

```text
[45, 60, 80, 90]
```

### Important Points

- Checks every element against a condition.
- Returns only matching elements.
- Creates a new array.
- Does not modify the original array when used normally.

---

## 9. reduce() Method

### Definition

The `reduce()` method combines all array elements into one final result.

### Syntax

```javascript
let result = array.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, initialValue);
```

### Example

```javascript
let marks = [75, 80, 65, 90, 85];

let totalMarks = marks.reduce((sum, mark) => sum + mark, 0);

console.log(totalMarks);
```

Output:

```text
395
```

### Understanding reduce()

```javascript
marks.reduce((sum, mark) => sum + mark, 0);
```

- `sum` – Accumulator that stores the running result.
- `mark` – Current element being processed.
- `0` – Initial value of the accumulator.

### Important Points

- Combines elements into one result.
- Returns a single accumulated value.
- Useful for calculating totals and other accumulated results.

---

## 10. Difference Between Array Methods

| Method | Purpose | Modifies Original Array? |
|---|---|---|
| push() | Adds at the end | Yes |
| pop() | Removes from the end | Yes |
| shift() | Removes from the beginning | Yes |
| unshift() | Adds at the beginning | Yes |
| map() | Transforms every element | No |
| filter() | Selects matching elements | No |
| reduce() | Combines elements into one result | No |

---

## 11. Common Mistakes to Avoid

### Mistake 1 – Incorrect Last Element Index

Incorrect:

```javascript
console.log(marks[marks.length]);
```

Correct:

```javascript
console.log(marks[marks.length - 1]);
```

Reason: Array indexing starts from `0`.

### Mistake 2 – Confusing push() and pop()

- `push()` adds an element.
- `pop()` removes an element.

### Mistake 3 – Confusing shift() and unshift()

- `shift()` removes the first element.
- `unshift()` adds an element at the beginning.

### Mistake 4 – Confusing map() and filter()

- `map()` transforms every element.
- `filter()` selects elements based on a condition.

### Mistake 5 – Using the Wrong Array with reduce()

If the task asks for the total of `bonusMarks`, use:

```javascript
let totalMarks = bonusMarks.reduce((sum, mark) => sum + mark, 0);
```

Do not accidentally calculate the total using the original array.

### Mistake 6 – Forgetting the Initial Value

For calculating a total, use `0` as the initial value:

```javascript
let total = marks.reduce((sum, mark) => sum + mark, 0);
```

---

## 12. Interview Questions and Answers

**Q1. What is an array in JavaScript?**

An array is a data structure used to store multiple values in a single variable.

**Q2. What is the starting index of an array?**

The starting index is `0`.

**Q3. What is the purpose of the length property?**

It returns the total number of elements in an array.

**Q4. What does push() do?**

It adds an element at the end of an array.

**Q5. What does pop() do?**

It removes and returns the last element of an array.

**Q6. What is the difference between shift() and unshift()?**

`shift()` removes the first element, whereas `unshift()` adds an element at the beginning.

**Q7. What is map()?**

`map()` creates a new array by transforming every element of the original array.

**Q8. What is filter()?**

`filter()` creates a new array containing elements that satisfy a condition.

**Q9. What is reduce()?**

`reduce()` combines array elements into a single result.

**Q10. Which array methods modify the original array?**

`push()`, `pop()`, `shift()`, and `unshift()` modify the original array.

**Q11. Does map() modify the original array?**

No. It returns a new array when used normally.

**Q12. What is the difference between map() and filter()?**

`map()` transforms elements, while `filter()` selects elements based on a condition.

**Q13. What is an accumulator in reduce()?**

The accumulator stores the running result while reduce() processes the array.

---

## 13. Quick Test

Answer these questions without checking the notes.

1. What is an array?
2. What is the first index of an array?
3. Which property returns the array length?
4. Which method adds an element at the end?
5. Which method removes the last element?
6. Which method removes the first element?
7. Which method adds an element at the beginning?
8. Which method transforms every array element?
9. Which method selects elements based on a condition?
10. Which method combines array elements into one result?
11. Does push() modify the original array?
12. Does map() normally modify the original array?
13. What is the purpose of the initial value in reduce()?

---

## 14. Day 09 Summary

Today I learned:

- Array creation and indexing.
- Array length and updating elements.
- `push()` and `pop()`.
- `shift()` and `unshift()`.
- `map()`.
- `filter()`.
- `reduce()`.
- Difference between array methods.
- Practical operations on a marks list.
- Calculating bonus marks, passed marks, total marks, and average marks.

### Final Learning Outcome

I can now use JavaScript arrays and their methods to add, remove, transform, filter, and calculate array data.

**Day 09 – Completed Successfully!**