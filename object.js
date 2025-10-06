//  object questions
// Easy ver
// 1. Create an object named student with properties: name, age, and grade. Print it to the console.

var student = {
    name: "Jiwoo sung",
    age: 24,
    grade: "D"
}
console.log(student)
// console.log(student.age)
// console.log(student.grade)

// 2. Access a property: Given the object:
// let car = { brand: "Toyota", model: "Corolla", year: 2020 };
// How would you print the model of the car?

 var car = { brand: "Toyota", model: "Corolla", year: 2020 };
console.log(car.model)

// 3. Add a new property:  Given the object:
// let book = { title: "Harry Potter", author: "J.K. Rowling" };
// Add a new property year with value 1997.

 var book = {title: "Harry Potter", author: "J.K. Rowling" };
 book.year = 1997
 console.log(book)

//  4. Change a property value:  If you have:
// let person = { name: "Ali", age: 19 };
// Change the age to 20.

var person = { name: "Ali", age: 19 };
person.age = 20
console.log(person)

// 5. Delete a property:  Given:
// let laptop = { brand: "Dell", ram: "8GB", storage: "256GB" };
// Delete the ram property from the object.

var laptop = { brand: "Dell", ram: "8GB", storage: "256GB" };
delete laptop.ram
console.log(laptop)


// Intermediate Question:

// 1. Loop through an object:    Given:
// let student = { name: "Sara", age: 18, grade: "A" };
// Write a program to loop through the object and print all keys and values.

var student = { name: "Sara", age: 18, grade: "A"}
for(var key in student)  
console.log(student[key])

// 2. Check if a property exists:   Given:
// let car = { brand: "Honda", model: "Civic" };
// Check if the property year exists in the object or not.

var car = { brand: "Honda", model: "Civic" }
if ("year" in car) {
    alert("property 'year' exists in the object")
}
else{
    alert("property 'year' does not exists in the object")
}

// 3. Nested objects:
// Given:
// let user = { name: "Ali", address: { city: "Karachi", country: "Pakistan"}};
// How would you print the user’s city?

var user = { name: "Ali", address: { city: "Karachi", country: "Pakistan"}};
console.log(user.address.city)

// 4. Convert object to array:    Given:
// let fruits = { apple: 10, mango: 5, banana: 7 };
// Convert this object into an array of keys using Object.keys().

var fruits = { apple: 10, mango: 5, banana: 7 }
var array = Object.keys(fruits)
console.log(array)

// 5. Merge two objects:    Given:
// let obj1 = { a: 1, b: 2 };   let obj2 = { c: 3, d: 4 };
// Merge them into a single object.

var obj1 = { a: 1, b: 2 }; 
var obj2 = { c: 3, d: 4 };

var Merge ={...obj1 , ...obj2};
console.log(Merge)