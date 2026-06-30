// todo DOM Exo 5 Student Registration Form
// CONCEPT
// You are building a small student registration system.
// The application must:
// Add students
// Display students
// Save students
// Load students after refresh
// Use DOM and localStorage.

// Create a form with:
// - input
// - button
// - ul
// - counter

// Tasks:

// 1. Select the form, input, ul and counter using querySelector().
// 2. Listen for the submit event.
// 3. Use preventDefault() to stop page refresh.
// 4. Get the value entered by the user.
// 5. If the input is empty display:
// "Please enter a student name"
// 6. Create a new li using createElement().
// 7. Put the student name inside the li.
// 8. Add the li into the ul using appendChild().
// 9. Update the counter every time a student is added.
// 10. Create an array called students and push every new student into it.
// 11. Save the array in localStorage using JSON.stringify().
// 12. When the page loads, retrieve the students from localStorage using JSON.parse() and display them.
// BONUS:
// - Listen for the input event.
// - Display:
// "User is typing..."
// every time the user types.
let form = document.querySelector('#studentForm');
let input = document.querySelector('#studentName');
let unordredList = document.querySelector('#students');
let counter = document.querySelector('p');
let total = document.querySelector('#total')
let submitBtn = document.querySelector('button')
let warning = document.getElementById('input-warning');
let liveTyping = document.querySelector('.liveTyping');
let clearBtn = document.querySelector('#clearAllBtn');
// let counting = 0;
let students = JSON.parse(localStorage.getItem('studentsSaved')) || [];
let counting = students.length;

counter.textContent = `Total Students: ${counting}`;

let retrieveStudents = localStorage.getItem('studentsSaved');
let convertToArray = JSON.parse(retrieveStudents);
if (convertToArray) {
    convertToArray.forEach(element => {
        let createList = document.createElement('li');
        createList.textContent = element;
        unordredList.appendChild(createList);
        createList.style.backgroundColor = 'lightgreen';
        createList.style.borderRadius = '10px'
        createList.style.padding = '10px'
        createList.style.margin = '15px'
        createList.style.listStyle = 'none'
    });   
}

input.addEventListener('keyup', (event) => {
if (input.value !== "") {
    liveTyping.style.display ='block';
    liveTyping.style.color ='blue';
    liveTyping.textContent = "User is typing..."
}else{
    liveTyping.style.display ='none'; 
}
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let userInput = input.value.trim();
    if (userInput === "") {
        warning.style.display = 'block';
    }else{
        warning.style.display = 'none';
        let createList = document.createElement('li');
        createList.textContent = userInput;
        unordredList.appendChild(createList);
        createList.style.backgroundColor = 'lightgreen';
        createList.style.borderRadius = '10px'
        createList.style.padding = '10px'
        createList.style.margin = '15px'
        createList.style.listStyle = 'none'
        createList.style.color ='blue';

        counting++;
        counter.textContent = `Total Students: ${counting}`;
        students.push(userInput);
        let convertArrayToString = JSON.stringify(students);
        localStorage.setItem('studentsSaved' ,convertArrayToString);
        // console.log(convertArrayToString);
        input.value = "";
        liveTyping.style.display ='none';
    }   
    
});
 
    clearBtn.addEventListener('click', () => {
    unordredList.innerHTML = "";
    students = [];
    counting = 0;
    counter.textContent = `Total Students: ${counting}`;
    localStorage.removeItem('studentsSaved');
});
