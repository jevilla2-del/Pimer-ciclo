'use strict';

function esPar(a) {
    return a % 2 === 0;
}

// Ingresar número
let numero = prompt("Ingresa un número:");

// Convertir a número
numero = Number(numero);

// Mostrar resultado
alert(esPar(numero));

let numb = function(n) {
    return n % 2 === 0;
};

alert(numb(4));


let number = (n) => n % 2 === 0;

alert(number(5));