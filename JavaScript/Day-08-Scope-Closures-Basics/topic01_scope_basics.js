// Topic 1 – Scope Basics:
let userName = "Onkar"; // Gloabal Variable 
function welcomeUser(){
    console.log(`Welcome ${userName}!`);
}

welcomeUser();
console.log(userName);

// Practice 
let city ="Pune";
function showCity(){
    console.log(`City: ${city}`)
}
showCity();
console.log(city);
