// Practical example of switch case
// switch case-switch case is the control structure like-if-else used to executed differentcode blocks based on the value of variables or expression

//Example1-Day of the week 
let day = 5;

switch (day) {
    case 1:
        console.log('monday');
        break
    case 2:
        console.log('tuesday');
        break
    case 3:
        console.log('Wednesday');
        break
    default:
        console.log('Invalid input');
    
}

//📝 Exercise
// Write a program using switch that:
// Asks the user to enter a number between 1 and 12 (representing months).
// Prints the name of the month (e.g., 1 → January, 2 → February, etc.).
// If the number is not between 1–12, print "Invalid month number".
// 👉 Hint: Use prompt() to take input, parseInt() to convert it to a number, and switch to check cases.

let monthDay = parseFloat(prompt('Enter the month'))

switch (monthDay) {
    case 1:
        console.log('January');
        break
    case 2:
        console.log('feburary');
        break
    case 3:
        console.log('march');
        break
    case 4:
        console.log('apr');
        break
    case 5:
        console.log('may')
        break
    case 6:
        console.log('june')
        break
    default:
        console.log('Invalid month')
        
}
