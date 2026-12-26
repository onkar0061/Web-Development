
# Day 05 – JavaScript Strings Revision

## 1. What is a String?

A string is a sequence of characters used to store text.

Example:

```javascript
let name = "Onkar";
let city = "Pune";

console.log(name);
console.log(city);
```

Output:
```text
Onkar
Pune
```

## 2. Template Literals

Template literals allow us to insert variables and expressions inside strings.

They use backticks (`).

Syntax:

```javascript
`Text ${variable}`
```

Example:

```javascript
let name = "Onkar";

console.log(`Hello ${name}`);
```

Output:
```text
Hello Onkar
```

## 3. String Length

The `length` property returns the total number of characters in a string.

Example:

```javascript
let name = "Onkar";

console.log(name.length);
```

Output:
```text
5
```

## 4. charAt()

The `charAt()` method returns the character at a specified position.

Syntax:

```javascript
string.charAt(index);
```

Example:

```javascript
let name = "Onkar";

console.log(name.charAt(0));
```

Output:
```text
O
```

## 5. slice()

The `slice()` method extracts a portion of a string.

Syntax:

```javascript
string.slice(start, end);
```

Example:

```javascript
let language = "JavaScript";

console.log(language.slice(0, 4));
```

Output:
```text
Java
```

Note: The ending index is not included.

## 6. toUpperCase()

The `toUpperCase()` method converts all letters into uppercase.

Example:

```javascript
let name = "onkar";

console.log(name.toUpperCase());
```

Output:
```text
ONKAR
```

## 7. toLowerCase()

The `toLowerCase()` method converts all letters into lowercase.

Example:

```javascript
let name = "ONKAR";

console.log(name.toLowerCase());
```

Output:
```text
onkar
```

## 8. trim()

The `trim()` method removes whitespace from the beginning and end of a string.

Example:

```javascript
let name = "  Onkar Davare  ";

console.log(name.trim());
```

Output:
```text
Onkar Davare
```

## 9. includes()

The `includes()` method checks whether a string contains specific text.

It returns `true` or `false`.

Example:

```javascript
let name = "Onkar Davare";

console.log(name.includes("Onkar"));
console.log(name.includes("Rahul"));
```

Output:
```text
true
false
```

## 10. replace()

The `replace()` method replaces matching text with new text.

Syntax:

```javascript
string.replace(oldValue, newValue);
```

Example:

```javascript
let message = "Hello World";

console.log(message.replace("World", "Onkar"));
```

Output:
```text
Hello Onkar
```

---

## Important Definitions

1. **String:** A data type used to store text.
2. **Template Literal:** A string written using backticks that supports variable interpolation.
3. **length:** A property that returns the total number of characters.
4. **charAt():** Returns a character at a specified index.
5. **slice():** Extracts a portion of a string.
6. **toUpperCase():** Converts text into uppercase.
7. **toLowerCase():** Converts text into lowercase.
8. **trim():** Removes whitespace from both ends.
9. **includes():** Checks whether specific text exists in a string.
10. **replace():** Replaces matching text with new text.

---

## Important Syntax

```javascript
string.length;

string.charAt(index);

string.slice(start, end);

string.toUpperCase();

string.toLowerCase();

string.trim();

string.includes("text");

string.replace("old", "new");

`Hello ${name}`;
```

---

## Quick Revision Questions

1. What is a string in JavaScript?
2. Which symbols are used for template literals?
3. What does the `length` property return?
4. What is the purpose of `charAt()`?
5. What does `slice()` do?
6. What is the difference between `toUpperCase()` and `toLowerCase()`?
7. What does `trim()` do?
8. What does `includes()` return?
9. What is the purpose of `replace()`?
10. What is the difference between `slice()` and `charAt()`?

---

## Common Mistakes to Avoid

- Using normal quotes instead of backticks when using `${}` interpolation.
- Forgetting that string indexes start from `0`.
- Assuming the ending index in `slice()` is included.
- Forgetting that `trim()` removes whitespace only from the beginning and end.
- Writing `touppercase()` instead of `toUpperCase()`.
- Forgetting that string methods return a new string rather than modifying the original string.

---

## Day 05 Summary

Today I learned JavaScript strings and common string methods.

### Topics Practised

- Strings
- Template literals
- length
- charAt()
- slice()
- toUpperCase()
- toLowerCase()
- trim()
- includes()
- replace()

### Exercise Completed

**Exercise 01 – Name Formatter**

Filename: `day05_exercise_01_name_formatter.js`

### Learning Outcome

I learned how to work with strings, format text, remove unnecessary spaces, change letter case, check text, and use template literals.

**Day 05 – Completed Successfully!**
