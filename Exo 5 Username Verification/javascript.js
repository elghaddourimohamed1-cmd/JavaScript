// todo exo5
// Exercise 1 — Username Verification
// Create two variables:

// let username1 = "Zakaria";
// let username2 = "Zakaria";
// Instructions:
// Check if the usernames are equal using ==
// If they are equal print :
// The usernames are equal
// Then check if they are strictly equal using ===
// if they are strictly equal using Display:
// The usernames are strictly equal

// OR

// The usernames are not strictly equal
// If the usernames are not equal:
// The usernames are not equal
// Exercise 2 — Game Age Verification
// Create a variable:

// let age = 16;
// Instructions:
// If age is greater than 18:
// You can enter the tournament
// Else if age equals 18:
// Welcome new player
// Else:
// You are too young 

// Bonus Challenge
// Create:
// let password = "1234";

// Check:

// if password equals "1234"
// print:
// Access granted

// Else:

// Wrong password





let username1 = "Zakaria";
let username2 = "Zakaria";

if (username1 == username2) {
    console.log('The usernames are equal');
}
else {
    console.log('The usernames are not equal');
}
if (username1 === username2) {
    console.log('The usernames are strictly equal');
}

let age = 16;
if (age > 18) {
    console.log('You can enter the tournament');
}
else if (age == 18){
    console.log('Welcome new player');
}
else {
    console.log('You are too young');  
}


let password = "1234";
if (password == 1234) {
    console.log('Access granted');   
}
else {
    console.log('Wrong password');  
}