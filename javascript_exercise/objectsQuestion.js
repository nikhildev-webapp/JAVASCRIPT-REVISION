//exercise1-create a car object with properties brand,model,year print them-task1
const car = {
    brand: "Bmw",
    model:'x20',
    year:2005
}

console.log('Car object', car);

//add the new property color to the object
car.color = "black";
console.log(car);

//write the function take object as a argument and retrun  the grade;
function greetGrade(student) {
    let marks = student.marks;
    if (marks >= 90) {
        return 'A'
    } else if (marks >= 75) {
        return 'B'
    } else if (marks>=50) {
        return 'C'
    } else {
        return 'F'
    }
}

let student1={name:'nikhil',marks:85}
let student2 = { name: 'tanjiro', marks: 45 }

console.log(student1.name+'->'+greetGrade(student1))
console.log(student2.name + '->' + greetGrade(student2))

//lop through object and print all keys & value
let animes = {
    anim1: 'dragon ballz',
    anime2: 'Naruto',
    anime3:'demon slayer'
}

for (let key in animes) {
    console.log(key + '->' + animes[key]);
}