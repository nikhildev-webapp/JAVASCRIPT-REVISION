// take the two number from the user and add the nuber show the result

function add() {
    let x = document.getElementById('num1').value;
    let y = document.getElementById('num2').value;

    let z = parseInt(x) + parseInt(y);
    let resu = document.createElement('p');
    resu.innerHTML = `Sum of both number is ${z}`;
    document.body.appendChild(resu);

}

// take the age of the user and check the user is eligible to vote or note

function vote() {
    let userName = document.getElementById('userName').value;
    let userAge = document.getElementById('userAge').value;
    let disName = document.createElement('p');

    if (userAge < 18) {
        disName.innerHTML = `mr ${userName} you are not to vote <br> you are minor`
        document.body.appendChild(disName);
    } else if (userAge <= 18 && userAge >= 75) {
        disName.innerHTML = `  mr${userName} You are eligible to vote`
        document.body.appendChild(disName);
    } else {
        disName.innerHTML = `mr ${userName} You are the Golden asset for our nation`
        document.body.appendChild(disName);
    }

}


