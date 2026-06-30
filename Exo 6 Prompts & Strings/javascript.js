// todo exo6
// Exercise 1 — Prompts & Strings
//  Practice:
// prompt()
// variables
// strings
// alerts
// string methods
// number conversion

// ---

// Instructions
// 1️⃣ Create a variable that stores a prompt:
// "What is your name?"

// 2️⃣ Display the result in an alert:
// "Welcome to the training: {{firstName}}"

// 3️⃣ Create another variable that stores a prompt:
// "How old are you?"

// 4️⃣ Display the result in an alert:
// "So your name is {{firstName}} and you are {{age}} years old"

// ---

// Challenges
//  Find a method that converts a string number into a real Number.
// Apply it to the age variable.

//  Find a method that transforms the first letter of the first name into uppercase.
// Apply it to the firstName variable.

//  Apply ALL these methods BEFORE displaying the alerts.

//  Find a method to display the length of a string.
// Example:
// firstName.length


let firstName = prompt("What is your name?");
let age = prompt("How old are you?");

// Convert age into Number
age = Number(age);

// First letter uppercase
firstName =
  firstName.charAt(0).toUpperCase() +
  firstName.slice(1);

// String length
console.log(firstName.length);

alert(`Welcome to the training: ${firstName}`);

alert(`So your name is ${firstName} and you are ${age} years old`);