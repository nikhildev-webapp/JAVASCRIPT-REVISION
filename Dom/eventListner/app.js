// evnet lsitner
//create a program after clicked the button text color should change
//for example-red to blue

const clickButton = document.getElementById('clickButton');
const nameBlock = document.getElementById('nameBlock');
clickButton.addEventListener('click', function () {
    if (nameBlock.style.color === 'red') {
        nameBlock.style.color = 'blue';
    } else {
        nameBlock.style.color = 'red';
    }
    console.log('The color changed')
})

//create the elements dynamically
const addEle = document.getElementById('addEle');
const container = document.getElementById('my-container');

addEle.addEventListener('click', () => {
    const heading1 = document.createElement('h1');
    heading1.innerText = 'Nikkhil kholiya';
    container.appendChild(heading1);
})

