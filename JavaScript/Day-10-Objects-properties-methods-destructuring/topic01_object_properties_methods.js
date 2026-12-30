// Topic 1 – Object Properties and Methods

let student = {
    name: "Onkar",
    age: 23,
    city: "Pune",
    course: "JavaScript",

    introduce: function(){
        console.log("My name is " + this.name);
        console.log("I am learning " + this.course);
    }
};

// Access Properties
console.log(student.name);
console.log(student.age);
console.log(student.city);
console.log(student.course);

// Call Method
student.introduce();