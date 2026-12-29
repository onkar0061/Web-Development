# Day 09 – JavaScript Arrays and Array Methods

## Overview

On Day 09, I learned about JavaScript Arrays and important array methods used to add, remove, transform, filter, and calculate array elements.

## Topics Covered

1. Arrays Basics
2. `push()` Method
3. `pop()` Method
4. `shift()` Method
5. `unshift()` Method
6. `map()` Method
7. `filter()` Method
8. `reduce()` Method
9. Practical Exercise – Operations on a Marks List

---

## 1. Arrays Basics

An array is a data structure that stores multiple values in a single variable.

### Syntax

```javascript
let arrayName = [value1, value2, value3];
```

### Example

```javascript
let studentMarks = [78, 85, 92, 67, 88];

console.log(studentMarks);
console.log(studentMarks[0]);
console.log(studentMarks.length);
```

### Important Points

- Array indexing starts from `0`.
- The first element is at index `0`.
- The last element is at `array.length - 1`.
- The `length` property returns the total number of elements.
- Array elements can be updated using their index.

### Updating an Array Element

```javascript
let marks = [70, 80, 90];

marks[0] = 95;

console.log(marks);
```

Output:

```text
[95, 80, 90]
```

---

## 2. push() Method

The `push()` method adds one or more elements at the end of an array.

### Example

```javascript
let marks = [70, 80, 90];

marks.push(95);

console.log(marks);
```

Output:

```text
[70, 80, 90, 95]
```

### Important Points

- Adds elements at the end.
- Modifies the original array.
- Returns the new array length.

---

## 3. pop() Method

The `pop()` method removes the last element from an array.

### Example

```javascript
let marks = [70, 80, 90];

let removedMark = marks.pop();

console.log(removedMark);
console.log(marks);
```

Output:

```text
90
[70, 80]
```

### Important Points

- Removes the last element.
- Modifies the original array.
- Returns the removed element.

---

## 4. shift() Method

The `shift()` method removes the first element from an array.

### Example

```javascript
let marks = [70, 80, 90];

let removedMark = marks.shift();

console.log(removedMark);
console.log(marks);
```

Output:

```text
70
[80, 90]
```

### Important Points

- Removes the first element.
- Modifies the original array.
- Returns the removed element.

---

## 5. unshift() Method

The `unshift()` method adds one or more elements at the beginning of an array.

### Example

```javascript
let marks = [80, 90];

marks.unshift(70);

console.log(marks);
```

Output:

```text
[70, 80, 90]
```

### Important Points

- Adds elements at the beginning.
- Modifies the original array.
- Returns the new array length.

---

## 6. map() Method

The `map()` method creates a new array by performing an operation on every element of the original array.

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
- Creates and returns a new array.
- Does not modify the original array when used normally.
- Useful for transforming array values.

---

## 7. filter() Method

The `filter()` method creates a new array containing only the elements that satisfy a specified condition.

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

## 8. reduce() Method

The `reduce()` method combines all array elements into one final result.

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

### Important Points

- Combines array elements into one result.
- Uses an accumulator to store the running result.
- The initial value is provided after the callback.
- Useful for calculating totals and other accumulated results.

### Understanding reduce()

```javascript
marks.reduce((sum, mark) => sum + mark, 0);
```

- `sum` – Accumulator.
- `mark` – Current array element.
- `0` – Initial accumulator value.

---

## 9. Difference Between Array Methods

| Method | Purpose | Modifies Original Array? |
|---|---|---|
| `push()` | Adds element at the end | Yes |
| `pop()` | Removes element from the end | Yes |
| `shift()` | Removes first element | Yes |
| `unshift()` | Adds element at the beginning | Yes |
| `map()` | Transforms every element | No |
| `filter()` | Selects matching elements | No |
| `reduce()` | Combines elements into one result | No |

---

## 10. Practical Exercise – Operations on a Marks List

**File:** `day09_exercise_01_marks_operations.js`

### Starting Array

```javascript
let studentMarks = [45, 67, 89, 32, 76];
```

### Tasks Completed

**Part A – Basic Array Operations**

1. Display original marks.
2. Add `95` using `push()`.
3. Remove the last mark using `pop()`.
4. Add `40` at the beginning using `unshift()`.
5. Remove the first mark using `shift()`.
6. Display removed marks.
7. Display updated marks.

**Part B – map()**

1. Add 5 bonus marks to every student.
2. Store the result in `bonusMarks`.
3. Display bonus marks.

**Part C – filter()**

1. Find marks greater than or equal to 60.
2. Store matching bonus marks in `passedMarks`.
3. Display passed marks.

**Part D – reduce()**

1. Calculate the total of bonus marks.
2. Store the result in `totalMarks`.
3. Calculate the average.
4. Store the result in `averageMarks`.
5. Display total and average.

**Part E – Original Array**

Display the original `studentMarks` array again.

### Expected Results

```text
Original Marks: 45,67,89,32,76

Last Removed Mark: 95
First Removed Mark: 40

Updated Marks: 45,67,89,32,76

Bonus Marks: 50,72,94,37,81

Passed Marks: 72,94,81

Total Marks: 334

Average Marks: 66.8

Original Marks: 45,67,89,32,76
```

---

## 11. Learning Outcomes

After completing Day 09, I can:

- Create arrays and store multiple values.
- Access array elements using indexes.
- Find the length of an array.
- Update array elements.
- Add elements using `push()` and `unshift()`.
- Remove elements using `pop()` and `shift()`.
- Transform elements using `map()`.
- Filter elements using `filter()`.
- Calculate totals using `reduce()`.
- Perform practical operations on a marks list.

---

## Day 09 Status

**Status:** Completed

**Main Learning:** JavaScript Arrays and Array Methods

**Practical:** Operations on a Marks List

**Next:** JavaScript Day 10