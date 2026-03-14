/*
let a, b = 0;
function suma(a, b){
    let r = 0;
    r = a + b;
    return r;
}

function resta(a, b){
    let r = 0;
    r = a - b;
    return r;
}
function multi(a, b){
    let r = 0;
    r = a * b;
    return r;
}

function divi(a, b){
    let r = 0;
    r = a / b;
    return r;
}
*/

function limpiar(){
    document.getElementById('display').value = '';
}

function limpiar1(){
    document.getElementById('display').value = display.value.toString().slice(0,-1);
}

function igual(){
    document.getElementById('display').value = eval(display.value);
}