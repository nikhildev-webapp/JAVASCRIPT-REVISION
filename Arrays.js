// Array are used to store multiple value in same variable
const student = ['nikhil', 'jhon', 'piyush', 'harsh']
console.log(student);
//find the length of the array
console.log('The length od array is', student.length);
//access the 0 index student 
console.log('Acces the student name of the index0:', student[0]);
//update the index value of the array
student[1] = 'naru'
console.log('change the value of the array', student);

//push the one element in the end of the array
student.push('Tanjiro')
console.log('push the new elmemt in the last of the array');
console.log(student);

//pop delete the  last element from the array
student.pop();
console.log('remove the last element of the array')
console.log(student);

// reverse the array 
student.reverse()
console.log('Reverse the array')
console.log(student);


//*High order function of array metho
//1-forEach method
const anime = ['dbz', 'demonslayer', 'naruto', 'onepiece', 'bleach'];

anime.forEach((value) => {
    console.log(value)
});

//2-map method
anime.map((val) => {
    console.log(val);
})

//3-find method
let ans = anime.find((val) => val === 'naruto')
console.log(anime);

//4-includes
anime.includes('naru');

//5-filter 
const number = [1, 2, 3, 4, 5, 6, 7, 8]
let newArray = number.filter((num) => num % 2 === 0);
console.log(newArray);

// 6-slice and splice
console.log('The slice method in array', anime.slice(0, 3));
console.log(anime)
let newAnimeArr = anime.splice(0, 4);
console.log(newAnimeArr);
console.log(anime);


// fid method example
const integer = [1, 2, 3, 4, 5, 6, 7, 18,25,36];
let first = integer.find(myfunction);

function myfunction(value, index, array) {
    return value > 18;
}

console.log(first)