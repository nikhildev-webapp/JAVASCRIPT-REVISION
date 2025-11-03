// Get the element using ElementbyId:
const el = document.getElementById('username');
el.innerText = 'jhon doe'
el.classList.add('red-color')
el.classList.add('underline')
el.classList.remove('red-color');

// add the inline style
el.style.textDecoration = 'underline';
el.style.color = 'tomato'

// add the style in parent element
el.parentElement.style.background = 'gray'

// remove the element from DOM
el.remove()


//Get the element using className
const elements = document.getElementsByClassName('block');
console.log(elements);
for (let i = 0; i < elements.length;i++){
    elements.item(i).style.background = 'blue';
}

