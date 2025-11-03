// IntroDuction to DOM Manuplation
// for taking input from the user using prompt

const vlaue = prompt('Enter your name', 'NIkhil')
let userName = document.createElement('h1');
userName.innerHTML = `Hello mr ${vlaue}`;
document.body.appendChild(userName);

// QuerySelector 
const body = document.querySelector('body');
console.log(body.innerHTML);

const div = document.querySelector('div');
div.innerHTML='<h1>This is hacked</h1>'

const username = document.querySelector('#username');
username.innerText = 'JhonDoe';

const para = document.querySelector('.paragraph');
console.log(para.innerHTML);

const ele = document.querySelectorAll('.block');
ele.forEach((e) => {
    console.log(e.innerText);
})

console.log(ele);
