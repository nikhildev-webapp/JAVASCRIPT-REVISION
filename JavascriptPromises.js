//promises in javascript
// built in Promise
async function getData() {
let resultFromServer =  await fetch('https://jsonplaceholder.typicode.com/posts')
console.log(resultFromServer);
}
getData();
console.log(result);

