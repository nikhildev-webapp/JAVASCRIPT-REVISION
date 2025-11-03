//!clousers-get outer scope of the function
// function init() {
//     const name = 'nikhil';
//     function sayMyName() {
//         console.log(name)
//     }
//     return sayMyName;
// }
// let fn = init();
// fn();

//! practical usecase-adder function
// function adder(num) {
//     function add(b) {
//         console.log(num + b);
//     }
//     return add
// }

// const addTo5 = adder(5);
// addTo5(2);
// addTo5(10);

//*practical project using clouser
const myName = document.getElementById('my-name');
const btn = document.getElementById('my-button');
    
function makeTextSizer(size) {
    
    function changeSize() {
        myName.style.fontSize = `${size}px`;
    }

    return changeSize;
}

const size12 = makeTextSizer(12);
const size20 = makeTextSizer(20);
const size30 = makeTextSizer(30);
const size70 = makeTextSizer(70);

btn.addEventListener('click', size70)
