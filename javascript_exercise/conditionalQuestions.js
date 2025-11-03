//exercise1-write the program to check person is eligible to vote or not. note implemant the age criteria to person about 80 is the special character
const age =-90;
if (age < 18) {
    console.log('You are a minor')
} else if (age >= 18) {
    console.log('You are eligible to vote')
} else (
    console.log('Invalid number')
)

//exercis2-write the program check the number is positive or negative
let number = -1;
if (number <= 0) {
    console.log('number is negative')
} else {
    console.log('Number is positive')
}

//exercise3-write program of grade system
let grade = 35;
switch (grade) {
    case 30:
        console.log('Fail');
        break
    case 33:
        console.log('passed')
        break
    case 70:
        console.log('C Grade')
        break
    case 80:
        console.log('B Grade')
        break
    case 90:
        console.log('A grade')
        break
    default:
        console.log("Invalid");
        break

}



