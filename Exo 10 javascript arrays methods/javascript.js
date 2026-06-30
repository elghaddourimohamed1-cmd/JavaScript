// todo Exo10
//*  Exercise 1

// Instructions
// 1️⃣ Create an array with 3 elements.
// Example:
// ```js
// ["html", "css", "javascript"]
let arr = ["html", "css", "javascript"];
// 2️⃣ Display the array.
console.log(arr);
// 3️⃣ Display the number of elements in the array.
console.log(arr.length);
// 4️⃣ Display the first element.
console.log(arr[0]);
// 5️⃣ Display the last element.
console.log(arr[arr.length - 1]);
// ---

//* JavaScript Arrays — Exercise 2

//  Instructions
// 1️⃣ Create an array with 3 elements.
let devframeworks = ['react', 'laravel', 'django'];
// 2️⃣ Add a new element using:
// push()
devframeworks.push('angular');
// 3️⃣ Display the array.
console.log(devframeworks);
// 4️⃣ Remove the last element using:
// pop()
devframeworks.pop();
// 5️⃣ Display the final array.
console.log(devframeworks);
// ---

//* JavaScript Arrays — Exercise 3

// Instructions
// 1️⃣ Create an array with 3 elements.
let arr2 = ['ai','machine learning','data'];
// 2️⃣ Add a new element at the beginning using:
// unshift()
arr2.unshift('analetics','git','sql');
// 3️⃣ Display the array.
console.log(arr2);
// 4️⃣ Remove the first element using:
// shift()
arr2.shift();
// 5️⃣ Display the final array.
console.log(arr2);
// ---

//* JavaScript Arrays — Exercise 4

// Instructions
// 1️⃣ Create an array with 5 elements.
let cars = ['bmw','audi','mercedes','renault','tesla']
// 2️⃣ Replace one element using:
// splice()
cars.splice(1,1,('chevrolet'));
console.log(cars);
// 3️⃣ Remove one element using:
// splice()
cars.splice(3, 1);
// 4️⃣ Display the final array.
console.log(cars);
// ---

//* JavaScript Arrays — Exercise 5

// Instructions
// 1️⃣ Create an array with 5 numbers.
let num = ['5','2','3','4','1'];
// 2️⃣ Display the array.
console.log(num)
// 3️⃣ Sort the array using:
// sort()
console.log(num.sort());
// 4️⃣ Reverse the array using:
// reverse()
console.log(num.reverse());
// 5️⃣ Display the final array.
console.log(num);
// ---

//* JavaScript Arrays — Exercise 6
//  Instructions

// 1️⃣ Create an array with 4 elements.
let arr3 = ['element-1','element-2','element-3','element-4'];
// 2️⃣ Use:
// includes()
// to check if one element exists.
let isIncludesInArray = arr3.includes('element-4');
// 3️⃣ Display the result.
console.log(isIncludesInArray);
// 4️⃣ Use:
// indexOf()
// to find the position of one element.
let indexOfArray = arr3.indexOf('elment-4');
// 5️⃣ Display the result.
// console.log(indexOfArray);
console.log(arr3.indexOf('element-4'));
// ---

//* JavaScript Arrays — Exercise 7

// Instructions
// 1️⃣ Create an array with 5 numbers.
let numbers = ['1','2','3','4','5'];
// 2️⃣ Use:
// forEach()
// to display each element one by one.
numbers.forEach((eachElement, index) => {
// 3️⃣ Display:
// the element
    console.log(eachElement);
// the index
    console.log(index);
});
// ---

//* JavaScript Arrays — Exercise 8

// Instructions
// 1️⃣ Create an array with 5 numbers.
// let numbers2 = ['1','2','3','4','5'];
let numbers2 = [1,2,3,4,5];
// 2️⃣ Use:
// map()
// to create a new array.
let double = numbers2.map(function(todouble){
// 3️⃣ Multiply every number by 2.
    return todouble * 2;
})
// 4️⃣ Display the new array.
console.log(double);
// ---

//* JavaScript Arrays — Exercise 9

//  Instructions
// 1️⃣ Create an array with 5 numbers.
let numbers3 = [11,25,34,4,5];
// 2️⃣ Use:
// filter()
// to keep only numbers greater than 10.
let numsGreatherThan10 = numbers3.filter(num => num > 10);
// 3️⃣ Display the new array.
console.log(numsGreatherThan10);
// ---

//* JavaScript Arrays — Exercise 10

//  Instructions
// 1️⃣ Create an array with 5 numbers.
let numbers4 = [91,15,74,9,2];
// 2️⃣ Use:
// find()
// to find the first number greater than 10.
let findNumGreatherThan10 = numbers4.find(num => num > 10);
// 3️⃣ Display the result.
console.log(findNumGreatherThan10);
