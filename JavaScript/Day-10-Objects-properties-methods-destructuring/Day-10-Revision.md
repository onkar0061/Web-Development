# JavaScript Day 10 – Revision Notes

## 1. What is an Object?
An object is a collection of key-value pairs used to store related information.

Example:
```javascript
let person = {
    name: "Onkar",
    age: 23,
    city: "Pune"
};
```

## 2. What are Object Properties?
Properties are variables stored inside an object.

Example:
```javascript
person.name;
person["city"];
```

## 3. What is an Object Method?
A method is a function stored inside an object.

Example:
```javascript
let person = {
    name: "Onkar",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

person.greet();
```

## 4. What is the `this` Keyword?
The `this` keyword refers to the current object when used in an object's method.

Example:
```javascript
this.name
```

## 5. What is Object Destructuring?
Object destructuring extracts properties from an object and stores them in variables.

Syntax:
```javascript
let { name, age } = person;
```

Important:
- Variable names normally match property names.
- We can extract selected properties.
- We don't need to extract every property.

## 6. What is an Array of Objects?
An array of objects stores multiple objects inside one array.

Example:
```javascript
let students = [
    { name: "Rahul", age: 21 },
    { name: "Priya", age: 22 },
    { name: "Amit", age: 20 }
];
```

## 7. Accessing Objects Inside Arrays

```javascript
students[0].name;
students[1].age;
students[2].name;
```

Remember:
- First object index = 0
- Second object index = 1
- Third object index = 2

## 8. Using For Loop with Objects

```javascript
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}
```

Explanation:
- `let i = 0`: Starts from index 0.
- `i < students.length`: Checks the array length.
- `i++`: Increases the index.
- `students[i].name`: Gets each student's name.

---

# Important Interview Questions

**Q1. What is an object in JavaScript?**

An object is a collection of key-value pairs used to store related data.

**Q2. What are object properties?**

Properties are values stored inside an object.

**Q3. What are object methods?**

Methods are functions stored inside objects.

**Q4. What is object destructuring?**

It is a way to extract properties from an object into separate variables.

**Q5. What is the difference between dot notation and bracket notation?**

Dot notation uses `object.name`, while bracket notation uses `object["name"]`.

**Q6. What does the `this` keyword do?**

It refers to the current object in an object's method.

**Q7. Can we store objects inside an array?**

Yes. We can store multiple objects inside an array.

**Q8. How do we access the first object in an array?**

Using index `0`.

**Q9. What is the purpose of `students.length`?**

It returns the total number of elements in the students array.

**Q10. How can we display every student's name?**

Using a `for` loop and `students[i].name`.

---

# Quick Revision Test

1. What is an object?
2. What is a property?
3. What is a method?
4. What is the purpose of `this`?
5. What is object destructuring?
6. How do you access the second object in an array?
7. How do you access the third student's marks?
8. What does `students.length` return?
9. Why do we use a `for` loop with an array of objects?
10. What is the difference between an object and an array of objects?

---

# Day 10 Summary

Today I learned:

- Creating JavaScript objects.
- Working with object properties.
- Creating and calling object methods.
- Accessing properties using dot and bracket notation.
- Using the `this` keyword.
- Extracting properties using destructuring.
- Creating arrays of student objects.
- Accessing objects using array indexes.
- Iterating through objects using a `for` loop.

**Day 10 Status: Completed**
