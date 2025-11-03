// Javascriupt functions

// function sayHello() {
//     console.log('Hy Nikhi')
// }

// sayHello();

// //create the function multiply two number
// function multi(num1,num2) {
//     console.log(num1 * num2);
// }

// multi(4, 5);

//create a function add the n number of arguments
function addNumber() {
    let ans = 0;
    for (let i = 0; i < arguments.length; i++){
        ans =ans+arguments[i];
    }
    return ans;
}

let result = addNumber(1, 2, 3, 4, 5);
console.log(result);

//add the n number using spread operator
function addNumberV2(...numbers) {
    let ans = 0;
    for (let i = 0; i < numbers.length; i++){
        ans += numbers[i];
    }
    return ans
}

let result2 = addNumberV2(1, 2, 3, 4, 5, 6, 7, 8, 8);
console.log('This answer is finding using the spread operator', result2);


// *arrow functions
const arrowExample = () => {
    console.log('This is the arrow function example')
}

arrowExample();

