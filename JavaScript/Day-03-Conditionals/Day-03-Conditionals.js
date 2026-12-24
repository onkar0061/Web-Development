// Topic 1 – if statement

let marks = 75;

if (marks >35) {
    console.log("You Passed!")
}

// Topic 2 – if/else statement
let age = 30;

if (age >= 18){
    console.log("Eligible to Vote!");
} 
else{
    console.log("Not Eligible to Vote!");
}

// Topic 3 – switch statement
let day = 3;

switch(day){
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    default:
        console.log("Invalid Day!")
}

// Topic 4 – Ternary Operator
let mark = 40;

let result = mark >= 35 ? "Passed":"Fail"
console.log(result)

// Practical Exercise – Grade Calculator
