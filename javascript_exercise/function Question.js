//Exercise1-write a function greet(name) that prints hello,<name>;
function greet(name) {
     return console.log(`Hello!,${name}`);
}
greet('nikhil');

//exercise2-create a function that return the square of number
function square(n) {
    return  console.log('sqaure of the given number:',n * n);

}
square(2);

//exercise3-write the function take 2 number and compare and retrun the larger number
function larger(num1, num2) {
    if (num1 > num2) {
        return num1
    } else {
        return num2
    }
}

console.log(larger(10, 20));

//exercise4-write the function retrun the given number is prime or not
function isPrime(n) {
    if (n <= 1) {
        return false
    }
    for (let i = 2; i <= Math.sqrt(n); i++){
        if (n % i === 0) {
            return false
        }
    }
    return true
}

console.log(isPrime(7))