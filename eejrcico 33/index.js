"use strict"
//ejercicio 33 : crear una funciones que reciba una string como argumento , y devuelva el indice del espacio separador *el string debe tener una frase de dos palabras

let frase="Hola mundo";

findSpaceWithFor(frase);

function findSpaceWithFor (phrase){
    let indexFound = -1;
    for (let i = 0; i <phrase.length; i++){
        
        if (phrase[i] === " "){
            indexFound = i;
        }
     }
        return indexFound;
    }
    
    alert (findSpaceWithFor (frase));


    let frase="Hola Mundo";
    let indice = findspacewithfor (frase);