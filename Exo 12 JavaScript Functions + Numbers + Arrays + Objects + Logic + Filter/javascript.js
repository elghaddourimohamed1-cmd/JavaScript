// todo Exo 12
//* EXERCISE 1 — Discover The Problem
// Instructions
// 1️⃣ Create 3 alerts manually.

// Example:

// alert("Welcome Zakaria");
// alert("Welcome Sara");
// alert("Welcome Yassine");
// alert("Welcome Zakaria");
// alert("Welcome Sara");
// alert("Welcome Yassine");
// 2️⃣ Observe the repetition.

// 3️⃣ Create a function called:
// welcomeStudent
function welcomeStudent() {
// 4️⃣ Inside the function display:
// Welcome student
console.log("Welcome student");
}
// 5️⃣ Call the function 3 times.
// welcomeStudent();
// welcomeStudent();
// welcomeStudent();
for (let i = 0; i < 3; i++) {
    welcomeStudent()  
}
//* EXERCISE 2 — First Parameters
// Instructions

// 1️⃣ Create a function called:
// sayHello
// 2️⃣ Add one parameter called:
// firstName
function sayHello(firstName) {
// 3️⃣ Display:
// Hello firstName
    console.log(`Hello  ${firstName}`);  
}
// 4️⃣ Call the function with different names.
// Example:
sayHello("Zakaria");
sayHello("Sara");
sayHello("Yassine");

//* EXERCISE 3 — Functions + Numbers
// Instructions
// 1️⃣ Create a function called:
// showSquare
function showSquare(number) {
// 2️⃣ Add one parameter:
// number
// 3️⃣ Display the square of the number.
// Example:
// 5 → 25
    sqrt = Math.sqrt(number)
    console.log(sqrt);
    powerof =Math.pow(number, 2)
    console.log(powerof);
}
// 4️⃣ Call the function multiple times.
showSquare(3)
showSquare(5)
showSquare(10)
//* EXERCISE 4 — Functions + Arrays
// Instructions
// 1️⃣ Create an array of students.
let students = ['med','alice','mike','elena']
// 2️⃣ Create a function called:
// displayStudents
function displayStudents(params) {
// 3️⃣ Use:
// forEach()
// inside the function.
// 4️⃣ Display each student one by one. 
params.forEach(element => {
    console.log(element);
});
}
displayStudents(students)

//* EXERCISE 5 — Functions + Objects

// Instructions
// 1️⃣ Create one object:
// student
student = {
// with:
// firstName
// age
// country
firstName: 'mohamed',
age: 30,
country: 'morocco'
}
// 2️⃣ Create a function called:
// displayStudent
function displayStudent(params) {
    console.log(params);
}
// 3️⃣ Pass the object as a parameter.
// 4️⃣ Display:
// Name:
// Age:
// Country:
displayStudent(student)

//* EXERCISE 6 — Return
// Instructions
// 1️⃣ Create a function called:
// addNumbers
// 2️⃣ Add 2 parameters:
// number1
// number2
function addNumbers(number1, number2) {
// 3️⃣ Return the addition.
// 4️⃣ Store the result in a variable.
    sum = number1 + number2
    console.log(sum);
}
// 5️⃣ Display the result.
addNumbers(5,5)


//* EXERCISE 7 — Logic
// Instructions

// 1️⃣ Create a function called:
// isAdult
// 2️⃣ Add one parameter:
// age
function isAdult(age) {
// 3️⃣ If age is greater than or equal to 18:
    if (age >= 18) {
// display:
// Adult
        console.log('Adult');
    }else{
// Otherwise display:
// Minor
        console.log('minor');
    }
}
// 4️⃣ Test the function with multiple ages.
isAdult(12)
isAdult(22)

//* EXERCISE 8 — Functions + filter()

// Instructions
// 1️⃣ Create an array of numbers.
let num = ['1','12','3','4','15']
// 2️⃣ Create a function called:
// getBigNumbers
function getBigNumbers(arr) {
// 3️⃣ Inside the function use:
// filter()
// 4️⃣ Keep only numbers greater than 10.
// let result = num.filter(element=>element>10)
// 5️⃣ Return the new array.
return console.log(arr.filter(element=>element>10));
// console.log(result);
}
getBigNumbers(num);
