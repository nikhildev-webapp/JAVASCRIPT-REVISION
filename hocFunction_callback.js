//High order function-A function take funcation as a arguments is called high order function
// Example
function add(a, b, cb) {
    let result = a + b;
    cb(result);
    
}

function showResult(result) {
    console.log(result)
}

add(2, 3, showResult);
console.log('task end');

