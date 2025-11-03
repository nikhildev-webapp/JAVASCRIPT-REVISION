// Environment setup

console.log('Hello world');

let a = 'js string example'
console.log(a)
let b;
console.log('Example of hoistig', b);
b = 'hoisting';
console.log('Hoisting example', b)

// javascript node.js
console.log('Nde.js example');

// variables
let Name = 'Nikhil';
console.log(Name);

// data types in javascript
let firstName = 'Nikhil'; //string
let age = 18; //number
let isApproved = false; //boolean
let lastName = undefined; 
let selectedColor = null;

// dynamic typing
// that means you change the data type of a variable#

//objects
const person = {
    name: 'nikhil',
    age: 18,
    education: 'Diploma',
    profeesion:'software developer'
}

console.log(person);

// change the value of the objects using-dotnotatiom
person.age = 20
console.log(person.age);

//change the value using Bracket notation
person['name'] = 'nonu'
console.log(person.name)

// log the objects
console.log(person)

//arrays-is the list of objects 
let selectedColors = ['red', 'green', 'blue','violet']; //empty array-array literals
console.log(selectedColors[2]) //access the 2 index element of the array

//functions-are perform specific task
function add(a,b) {
    return a + b;
}

console.log(add(1,2));

console.log('lets practice it....');
