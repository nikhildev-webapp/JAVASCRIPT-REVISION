//exercise1-print the number from 1 to 20 using for loop
for (let i = 0; i <= 20; i++){
    console.log(i);
}

//exercise2-printe the muliplication of 7
const number = 7;
for (let i = 1; i <= 10; i++){
    const result = number * i;
    console.log(`${number}x${i}=${result}`);
}

//exercise3-calcluate the sum of number from 1 to 100 using loop
let sum = 0;
for (let i = 1; i <= 100; i++){
    sum += i;
}
console.log('The sum of first 100 number is :', sum);

//exercise3-printe the only even number from 1 to 50
let i = 1;
while (i <= 50) {
    if (i % 2 === 0) {
        console.log(i)
    }
    i++;
}
