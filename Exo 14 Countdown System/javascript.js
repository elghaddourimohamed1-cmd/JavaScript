// todo exo14

//todo PROJECT — Developer Management System
// Instructions
// Create an array called:
// developers
// Each developer should contain:
// firstName
// age
// country
// skills
// isEmployed
// salary

// Example:

// {
//    firstName: "Yassine",
//    age: 24,
//    country: "Morocco",
//    skills: ["html", "css", "javascript"],
//    isEmployed: true,
//    salary: 4000
// }

let developers = [
    {
        firstName: "Imane",
        age: 24,
        country: "Morocco",
        skills: ["html", "css", "javascript"],
        isEmployed: true,
        salary: 4000
    },
    {
        firstName: "Youssef",
        age: 28,
        country: "Morocco",
        skills: ["javascript", "react", "node.js"],
        isEmployed: true,
        salary: 6500
    },
    {
        firstName: "Sara",
        age: 22,
        country: "Tunisia",
        skills: ["html", "css", "bootstrap"],
        isEmployed: false,
        salary: 0
    },
    {
        firstName: "Ahmed",
        age: 30,
        country: "Egypt",
        skills: ["python", "django", "postgresql"],
        isEmployed: true,
        salary: 7500
    },
    {
        firstName: "Fatima",
        age: 26,
        country: "Algeria",
        skills: ["java", "spring", "mysql"],
        isEmployed: true,
        salary: 7000
    },
    {
        firstName: "Omar",
        age: 35,
        country: "Jordan",
        skills: ["c#", ".net", "azure"],
        isEmployed: true,
        salary: 9000
    },
    {
        firstName: "Leila",
        age: 27,
        country: "Morocco",
        skills: ["vue.js", "javascript", "css"],
        isEmployed: false,
        salary: 0
    }
];

// FUNCTIONS TO CREATE
// 1️⃣ displayDevelopers()
function displayDevelopers(st, property) {
    st.forEach(element => {
        if (property) {
            console.log(element[property]);
        } else {
            console.log(element);
        }
    });
}
// Display all developers.
displayDevelopers(developers)
// Display:
// name
displayDevelopers(developers, "firstName");
// country
displayDevelopers(developers, "country");
// salary
displayDevelopers(developers, "salary");

// 2️⃣ addDeveloper()
// Add a new developer into the array.
// The function should receive:
// firstName
// age
// country
// skills
// isEmployed
// salary
developers.push({
firstName: "elena",
age: 17,
country: "spain",
skills: ["git", "veu js", "python"],
isEmployed: true,
salary: 9000
})
displayDevelopers(developers)

// 3️⃣ showAdultDevelopers()
// Display only developers older than 18.
// Use:
// filter()
function showAdultDevelopers() {
    console.log(developers.filter(element => element.age > 18)); 
}
showAdultDevelopers()

// 4️⃣ showUnemployedDevelopers()
// Display only developers where:
// isEmployed === false
function showUnemployedDevelopers() {
    console.log(developers.filter(element => element.isEmployed == true));
}
showUnemployedDevelopers()
// 5️⃣ addSkill()
// Add a new skill to one developer using:
// push()
function addSkill() {
    developers[0].skills.push('git')
    console.log(developers[0].skills);
}
addSkill()
// 6️⃣ removeSkill()
// Remove one skill from a developer using:
// splice()
function removeSkill() {
    console.log(developers[2].skills);
    developers[2].skills.splice(2, 1)
    console.log(developers[2].skills);
}
removeSkill()
// 7️⃣ updateSalary()
// Change the salary of one developer.
function updateSalary() {
    console.log(developers[0].salary);
    developers[0].salary = 10000
    console.log(developers[0].salary);
}
updateSalary()
// 8️⃣ findDeveloper()
// Use:
// find()
// to find one developer by firstName.
function findDeveloper(params) {
    console.log(developers.find(element => element.firstName == params));
}
// findDeveloper('Mohamed')
// findDeveloper('mike')
// findDeveloper('elena')
findDeveloper('Yassine')

// 9️⃣ showHighSalaryDevelopers()
// Display developers with salary greater than 5000.
// Use:
// filter()
function showHighSalaryDevelopers() {
    console.log(developers.filter(element => element.salary > 5000));
}
showHighSalaryDevelopers()

// 🔟 calculateTotalSalaries()
// Calculate the total salaries of all developers.
// BONUS
// Use:
// forEach()
function calculateTotalSalaries(totla) {
    let totalSalarys = 0;
    totla.forEach(element => {
        totalSalarys += element.salary;
        // console.log(element.salary);   
        console.log(totalSalarys);    
    })    
}
calculateTotalSalaries(developers)

// 1️⃣1️⃣ showDeveloperSkills()
// Display:
// developer name
// all skills one by one
// Use:
// forEach()
// Nested loops are required.
function showDeveloperSkills() {
    developers.forEach(developer => {
        console.log("developer " + developer.firstName + " has following skills : " );
        developer.skills.forEach(skill => {
            console.log(skill);
        })
     })
}
showDeveloperSkills()

function showDeveloperSkills(dev) {
    dev.forEach(element => {
        console.log("developper named " + element.firstName + " has following skills ");
        element.skills.forEach(skill => {
            console.log(skill);  
        })
    })
}
showDeveloperSkills(developers)
