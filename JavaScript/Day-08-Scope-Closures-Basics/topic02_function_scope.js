// Topic 2 – Function Scope:
function showUser(){
    let userName ="Onkar";  // Function Scope , variable declared inside the function.
    console.log(`Username: ${userName}`);
}
showUser();

// Practice
function studentDetails(){
    let studentName = "Onkar";
    console.log(`Student Name: ${studentName}`);
}
studentDetails();