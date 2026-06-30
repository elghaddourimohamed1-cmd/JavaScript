// todo DOM Exo 3 Student Dashboard
// Instructions
// 1
// Change:
// Student Dashboard
// to:
// MolenGeek Dashboard
// using:
// textContent
// let heading = document.querySelector('h1');
// heading.textContent = "MolenGeek Dashboard";

// ---

// 2
// Select all:
// <li>
// elements using:
// querySelectorAll()
// Display them in the console.
let unordredlist = document.querySelectorAll('li');
console.log(unordredlist);

// ---

// 3
// Change the status:
// Offline
// to:
// Online
// using:
// innerHTML
let astatus = document.querySelector('.status');
astatus.innerHTML = 'Online';

// ---

// 4
// Create a click event on the button using:
// addEventListener()
let button = document.querySelector('button');
button.addEventListener('click', ()=>{
    console.log("clicked me");
    
})

// ---

// 5
// When the button is clicked:
// Get the value written inside the input.
// Example:
// Ahmed
let input = document.querySelector('input');
// console.log(input);
let userinput = input.value='Ahmed';
// ---

// 6
// Replace:
// Unknown Student
// with the value entered by the user.
// Example:
// Ahmed
let card = document.querySelector('.card h2');
card.textContent = userinput;

// ---

// 7
// Add a class called:
// active
// to the card.
// Use:
// classList.add()
let selectCard = document.querySelector('.card');
selectCard.classList.add('active');

// ---

// 8
// Change the card style using JavaScript.
// Example:
// backgroundColor
// color
// padding
// borderRadius
selectCard.style.backgroundColor = 'lightGreen';
selectCard.style.color = 'blue';
selectCard.style.padding = '5px';
selectCard.style.borderRadius = '15px';

// ---

// 9
// When the button is clicked:
// Change all course names to uppercase.
// Example:
// HTML
// CSS
// JAVASCRIPT
unordredlist.forEach(item => {
    item.textContent = item.textContent.toUpperCase();
});

// ---

// BONUS
// When the input is empty and the user clicks the button:
// Display:
// Please enter your name
// in the console.
// Do not update the card. 
button.addEventListener('click', () => {
    if (input.value.trim() === "") {
    alert("Please enter your name");  
}
})

let title = document.querySelector('h1');
title.textContent='MolenGeek Dashboard';

let list = document.querySelectorAll('li');
list.forEach(item => {
    console.log(item.textContent);
    item.textContent = item.textContent.toUpperCase()
})

let statuss = document.querySelector('.status');
statuss.innerHTML ='Online';

let inpuT = document.querySelector('input');
let unknown = document.querySelector('h2')

// let button = document.querySelector('button')
console.log(button);
button.addEventListener('click', () => {
    inpuT.value = ('Ahmed');
    unknown.textContent = inpuT.value;
    
})

// let card = document.querySelector('.card');
card.classList.add('active');
card.style.backgroundColor='lightgreen'
card.style.color='blue'
card.style.padding='10px'
card.style.borderRadius='15px'
card.style.textAlign='center'

