// todo exo11
//  JavaScript  Arrays + Objects

//  Instructions

// 1️⃣ Create an array called "students".
// 2️⃣ Inside the array add 3 objects.    
// Each object should contain:
// firstName
// age
// country
// skills (array)
// Example of skills:
// ["html", "css", "javascript"]
let students = [{firstName:'mohamed',age:30,country:'morocco',skills:["html", "css", "javascript"]},
    {firstName:'alice',age:35,country:'spain',skills:["veu js", "react", "react native"]},
    {firstName:'charlie',age:29,country:'usa',skills:["php", "laravel", "sql"]}
];
// ---

// 3️⃣ Display the whole array.
console.log(students);
// 4️⃣ Display:
// the first student's name
console.log(students[0].firstName);
// the second student's country
console.log(students[1].country);
// the third student's skills
console.log(students[2].skills);
// ---

// 5️⃣ Add a new skill to one student using:
// push()
students[0].skills.push('Node JS');
console.log(students[0].skills);
// ---

// 6️⃣ Change the age of one student.
students[2].age = 33;
console.log(students[2].age);
// ---

// 7️⃣ Add a new property:
// isGraduated
// to one student.
students[0].isGraduated = true; 
console.log(students[0]);
// ---

// 8️⃣ Remove one skill from one student.
// delete students[0].skills[3];
students[0].skills.splice(3, 1)
console.log(students[0]);
// ---

// 9️⃣ Use:
// forEach()
// to display:
// student name
students.forEach(element => {
    console.log(element.firstName);
// student country
    console.log(element.country);
});
// ---

// 🔟 BONUS CHALLENGE 

// Create a new array called:
// adultStudents
let adultStudents = [{fName:'med',age:17},{fName:'alice',age:20},{fName:'mike',age:22},{fName:'bob',age:25},{fName:'elena',age:18},];
// Use:
// filter()
// to keep only students older than 18.
let olderThan18 = adultStudents.filter(student => student.age > 18);
// Display the final array. 
console.log(olderThan18);

