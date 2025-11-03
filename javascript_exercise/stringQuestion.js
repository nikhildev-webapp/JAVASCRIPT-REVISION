//exercise1-write a program to count the number of character in a string without length 
function countChar(str) {
    let count = 0;
    for (let char of str){
        count++
    }
    return count
}

console.log(countChar('Helloworld'));


//exercise2-check the string is palindrome
function isPlaindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false
        }
        left++;
        right--;
    }
    return true
}

console.log(isPlaindrome('nitin'));

//exercise3-convert string to uppercase without using .toUpperCase();
function toUpperCaseCustom(str) {
    let result = "";
    for (let char of str) {
        let code = char.charCodeAt(0);
        if (code >= 97 && code <= 122) { // a–z
            result += String.fromCharCode(code - 32);
        } else {
            result += char;
        }
    }
    return result;
}

console.log(toUpperCaseCustom("hello World!")); // HELLO WORLD!

