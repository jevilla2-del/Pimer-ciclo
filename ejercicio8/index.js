"use strict";
let precioenkm=0.25;
let arranque=0.50;
let distancia=prompt("ingrese la distancia recorrida en km");
let preciofinal=arranque+(distancia*precioenkm);

if (preciofinal<1.50)
{
    preciofinal=1.50;
}
alert("el preecio final del viaje es de :"+preciofinal+"$");


    






 
