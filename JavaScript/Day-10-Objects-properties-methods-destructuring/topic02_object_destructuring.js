// Topic 2 – Object Destructuring
let student = { 
    name: "Onkar",
    age:23,
    city: "Pune",
    course: "JavaScript",
    college: "JSPM"
};

let { name, age}  = student;
console.log(name);
console.log(age);

let {city, course} = student;
console.log(city);
console.log(course);

let {college} = student;
console.log(college);