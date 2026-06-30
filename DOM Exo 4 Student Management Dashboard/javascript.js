// todo DOM Exo 4 Student Management Dashboard

// CONCEPT

// You are building a small dashboard for a coding school.

// The user must be able to:

// Add students
// Display students
// Remove students
// Change student status
// Count students
// Modify the interface dynamically

// Use JavaScript DOM only.

// HTML
// <h1>Student Dashboard</h1>

// <input type="text" placeholder="Student name">

// <button id="addBtn">Add Student</button>

// <p>Total Students: 0</p>

// <ul id="students"></ul>

// TASKS
// 1-Change:
// Student Dashboard to:
// MolenGeek Dashboard
// using:
// textContent
// 2-When the user clicks:
// Add Student
// Get the value from the input using:
// input.value

// 3-If the input is empty display:
// Please enter a student name
// and stop the process.
// 4-Create a new:
// <li>
// using:
// createElement()
// 5-Put the student name inside the li.
// 6-Add the li inside:
// <ul>
// using:
// appendChild()
// 7-Each student must automatically receive:
// Active
// status. Example:
// Ahmed - Active
// Use:
// innerHTML
// 8-Add a class called:
// student
// using:
// classList.add()
// 9-Change the style of the new student using JavaScript:
// style.backgroundColor
// style.padding
// style.margin
// 10-Update:
// Total Students: 0
// every time a student is added.
// 11-When a student is clicked toggle a class called:
// graduated
// Use:
// classList.toggle()
// 12-Display in console:
// event.target
// when a student is clicked.
// 13-Add a button inside every student:
// Delete
// Use:
// createElement()
// 14-When Delete is clicked remove the student from the page using:
// remove()
// 15-Update the total number of students after deletion.

let title = document.querySelector('h1');
title.textContent = "MolenGeek Dashboard";

let countStudents = 0;
let addStudent = document.getElementById('addBtn')
let inputVal = document.querySelector('input');

addStudent.addEventListener('click' , ()=> {
    console.log(inputVal.value);
    if (inputVal.value==="") {
        alert("Please enter a student name");  
    }
    let createList = document.createElement('li');
    createList.textContent = inputVal.value + " - Active";
    inputVal.value = "";
    let targetUl = document.getElementById('students') ;
    targetUl.appendChild(createList);
    targetUl.classList.add('student');
    createList.style.backgroundColor = 'lightgreen'
    createList.style.color = 'black'
    createList.style.borderRadius = '10px'
    createList.style.padding = '10px'
    createList.style.margin = '15px'
    createList.style.listStyle = 'none'

    // countStudents +=  1
    console.log(countStudents);
    let totalStudents = document.querySelector('p');
    totalStudents.textContent = `Total Students: ${countStudents}`;
    console.log(totalStudents);

            let addBtn = document.createElement('button');
        addBtn.textContent = "Delete"
        // targetUl.appendChild(addBtn);
        createList.append(addBtn);
        createList.style.display = 'flex'
        createList.style.justifyContent = 'space-between'
    
    createList.addEventListener('click', (e) => {
        // console.log(e.target);
        let targ = e.target.textContent
        console.log(targ);
        createList.classList.toggle('graduated');

    })
    addBtn.addEventListener('click', () => {
        createList.remove();
        countStudents -=  1
        totalStudents.textContent = `Total Students: ${countStudents}`;       
    })
})
