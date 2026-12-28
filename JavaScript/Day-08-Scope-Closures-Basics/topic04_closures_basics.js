// Topic 4 – Closures Basics:
function outerFunction(){
    let message = "Hello Onkar";

    function innerFunction(){
        console.log(message);
    }
    innerFunction();
}

outerFunction();

// Practice
function userDetails(){
    let userName = "Onkar";
    function displayName(){
        console.log(userName)
    }
    displayName();
}
userDetails();