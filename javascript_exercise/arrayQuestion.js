//exercise1-create a array of fruit and print only first and last value of the array
const fruit = ['apple', 'mango', 'banana', 'kiwi', 'pineapple'];
const firstFruit = fruit[0];
const lastFruit = fruit[4];
console.log(`First fruit ${firstFruit}, Last fruit ${lastFruit}`);

//tassk2-modify the array add new fruit to the begining and end of the array
fruit.unshift('greenApple');
fruit.push('grapes')
console.log(fruit);

//exercise2-write the program to find the largest number of the array
//firstMethod-using math.max()
const numbers = [1, 2, 3, 4, 5, 6, 10, 20, 40];
const largestNumber = Math.max(...numbers);
console.log('First method output:',largestNumber);

//secondMethod-using for loop
let largerNumber = numbers[0];
for (let i = 0; i < numbers.length; i++){
    if (numbers[i] > largerNumber) {
        largerNumber = numbers[i];
    }
}
console.log("Second method output:", largerNumber);

//exercise3-write the program to reverse array without using reverse function
function reverseArray(arr) {
    let reversed = [];
    for (let i = arr.length - 1; i >= 0;i--) {
        reversed.push(arr[i]);        
    }
    return reversed;
}

console.log('orignal array', [1, 2, 3, 4, 55, 6, 7]);
console.log('reversed arra:', reverseArray([1, 2, 3, 4, 55, 6, 7]));
