let students = [
    {name: "Onkar",
age:23,
city:"Pune",
course:"SQL",
marks:88},
{
    name:"Rahul",
    age:22,
    city:"Nagpur",
    course:"CSS",
    marks: 75
},
{
    name:"Sakshi",
    age:22,
    city:"Pune",
    course:"Python",
    marks: 79
}
];
// Display the complete students array
console.log("All Students:",students);

// Display the name of the first student
console.log(`\nFirst student's name: ${students[0].name}`);

// Display the age of the second student
console.log(`Second Student's Age: ${students[1].age}`);

// Display the course of the third student.
console.log(`Third Student's Course: ${students[2].course}`);

// Display the marks of the first student
console.log(`First Student's Marks: ${students[0].marks}`);

// Use a for loop to display the name of every student.
console.log("\nStudent Names:")
for (let i=0; i<students.length; i++){
    console.log(students[i].name);
}