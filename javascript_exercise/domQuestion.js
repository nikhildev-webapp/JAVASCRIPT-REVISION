const value = document.getElementById('value');
const btn = document.getElementById('btn');
const answer = document.getElementById('answer')

btn.addEventListener('click', () => {
    let text = value.value;
    answer.innerText = text;

})

//change the background color
function changeColor() {
    document.getElementById('bodyColor').classList.toggle('background1');
}