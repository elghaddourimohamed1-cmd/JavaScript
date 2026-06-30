// todo exo8 : JavaScript Arrays
//* JavaScript Arrays — Exercise 1
// Instructions
// 1️⃣ Create a variable containing an array with 3 elements.
// ["coding 20", "coding 21", "coding 22"]
let arr = ["coding 20", "coding 21", "coding 22"];
// 2️⃣ Display the elements of the array.
console.log(arr);
// 3️⃣ Display the number of elements in the array.
console.log(arr.length);
// 4️⃣ Display the array elements one by one.
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);   
}
//* JavaScript Arrays — Exercise 2
//  Instructions

// 1️⃣ Create an array with 3 elements.
let dev = ['HTML','CSS','JAVASCRIPT'];
// 2️⃣ Display the array.
console.log(dev);
// 3️⃣ Add your first name to the array and display it.
dev.push('mohamed');
console.log(dev);
//* JavaScript Arrays — Exercise 3
//  Instructions

// 1️⃣ Create an array with 3 elements.
let devframeworks = ['react', 'laravel', 'django'];
// 2️⃣ Display the array.
console.log(devframeworks);
// 3️⃣ Add your first name to the array and display it.
devframeworks.push('mohamed')
console.log(devframeworks);
// 4️⃣ Replace one element in the array with something else and display the result.
devframeworks[3] = 'angular';
console.log(devframeworks);
//* JavaScript Arrays — Exercise 4
//  Instructions

// 1️⃣ Create an array with 3 elements.
let arr2 = ['A' ,'B' ,'C' ,'D'];
// 2️⃣ Display the array.
console.log(arr2);
// 3️⃣ Add your first name to the array and display it.
arr2.push('mohamed');
console.log(arr2);
// 4️⃣ Replace one element in the array with something else.
arr2[1] = '<Body>';
console.log(arr2);
// 5️⃣ Remove one element from the array.
arr2.splice(3, 1);
// 6️⃣ Display the final array. 
console.log(arr2);