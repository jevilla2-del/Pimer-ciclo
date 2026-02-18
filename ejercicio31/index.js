"use strict";
const container = document.getElementById("container");

const nuevoTitulo = document.createElement("h1");
nuevoTitulo.textContent = "Estudiante";

const students = ["luis", "Maria", "Yosef", "Ana", "Carlos","Jacky", "selene", "Felipe"];

const nuevaLista = document.createElement("ol");

students.forEach( (student) => 
{
const item =document.createElement("li");
item.textContent = student; 
nuevaLista.appendChild(item);
 }

);

container.appendChild(nuevoTitulo);
container.appendChild(nuevaLista);
