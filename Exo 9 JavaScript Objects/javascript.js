// todo exo9

//* JavaScript Objects — Exercise 1
// Instructions
// 1️⃣ Create an object called student.
let student = {
// 2️⃣ Add the following properties:
// firstName
// age
// country
// isStudent
firstName: 'mohamed',
age: 30,
country: 'morocco',
isStudent: true,
}
// 3️⃣ Display the whole object.
console.log(student);

// 4️⃣ Display:
// student first name
console.log(student.firstName);
// student age
console.log(student.age);
// ---

//* JavaScript Objects — Exercise 2
// Instructions
// 1️⃣ Create an object called car.
let car = {
// 2️⃣ Add the following properties:
// brand
// model
// year
// color
brand: 'BMW',
model: 540,
year: 2020,
color: 'black',
}
// 3️⃣ Display the object.
console.log(car);
// 4️⃣ Change the color of the car.
car.color = 'white'
// 5️⃣ Display the updated object.
console.log(car);
// ---

//* JavaScript Objects — Exercise 3
// Instructions
// 1️⃣ Create an object called user.
let user = {
// 2️⃣ Add:
// username
// email
// password
username: 'mohamed',
email: 'mohamed@gmail.com',
password: 123456789,
}
console.log(user);
// 3️⃣ Add a new property called:
// ```js
user.jsLevel = 'beginner'
console.log(user);
// isLoggedIn
user['isLoggedIn'] = true
console.log(user);