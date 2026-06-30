// todo DOM Exo 2 Student Profile Card

// Instructions
// Select the title using:
// querySelector()
let title = document.querySelector('h1');
// Change:
// Welcome Student
// to:
// Welcome to MolenGeek
// using:
// textContent
title.textContent = "Welcome to MolenGeek";

// ---

// Select the description.
// Change:
// Learning JavaScript DOM
// to:
// Building interactive web pages
// using:
// innerHTML
let description = document.querySelector('.description');
description.innerHTML=("Building interactive web pages");
// ---

// Select the input.
// Display its value in the console.
let input = document.querySelector('input');
console.log(input.value);

// ---

// Select the button.
// Add:
// addEventListener()
// with a:
// click
// event.
// When the button is clicked:
// display:
// Button clicked
// in the console.
let button = document.querySelector('button')
button.addEventListener('click', () => {
    console.log('Button clicked');
});

// ---

// Select the card.
// When the button is clicked:
// Change:
// Student Name
// to:
// Future Developer
let card = document.querySelector('.card');
card.innerHTML =("<h2>Future Developer</h2>");
// ---

// Add a class called:
// active
// to the card using:
// classList.add()
card.classList.add('active');
// ---

// Change the card background color using:
// style.backgroundColor
// Example:
// lightgreen
// card.style.backgroundColor = 'lightgreen';
card.style.backgroundColor = 'white';
