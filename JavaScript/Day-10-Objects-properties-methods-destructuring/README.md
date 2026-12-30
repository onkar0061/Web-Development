# JavaScript Day 10 – Objects

## Topics Covered
1. Objects
2. Object Properties
3. Object Methods
4. Accessing Object Properties
5. Object Destructuring
6. List of Student Objects
7. Using Loops with Objects

## 1. Objects
An object is a collection of related data stored in key-value pairs.

Example:
```javascript
let student = {
    name: "Onkar",
    age: 23,
    city: "Pune"
};
```

## 2. Object Properties
Properties store information inside an object.

Accessing properties:
```javascript
student.name;
student["age"];
```

## 3. Object Methods
A method is a function stored inside an object.

Example:
```javascript
let student = {
    name: "Onkar",

    introduce: function() {
        console.log("My name is " + this.name);
    }
};

student.introduce();
```

## 4. Object Destructuring
Destructuring allows us to extract object properties into separate variables.

Syntax:
```javascript
let { name, age } = student;
```

## 5. List of Student Objects
We can store multiple objects inside an array.

Example structure:
```javascript
let students = [
    {
        name: "Onkar",
        age: 23,
        city: "Pune",
        course: "SQL",
        marks: 88
    }
];
```

## 6. Accessing Objects Inside Arrays

```javascript
students[0].name;
students[0].age;
students[0].marks;
```

Array indexes start from 0.

## 7. Using a For Loop with Objects

We can use a for loop to access every student in an array.

```javascript
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}
```

## Files Created
- `topic01_object_properties_methods.js`
- `topic02_object_destructuring.js`
- `topic03_student_objects.js`

## Day 10 Learning Target
Successfully understand and use JavaScript objects, properties, methods, destructuring, and arrays containing multiple objects.

**Status: Completed**
