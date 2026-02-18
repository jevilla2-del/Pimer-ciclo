"use strict";
const listContainer = [
    { id: 1,
        fullName: "Jonnathan Lopez", 
        URL: "https://i.pinimg.com/736x/1e/a5/ea/1ea5eab29d88036c4b7a4daa462a8b59.jpg"
    },
    { id: 2,
        fullName: "Maria Rodriguez",
        URL: "https://i.pinimg.com/736x/7c/b4/ed/7cb4edc16cee1aaf3bf09fb98f0821c6.jpg"
    },
    { id: 3,
        fullName: "Luis Martinez",
        URL: "https://i.pinimg.com/736x/e9/3a/09/e93a0996a2d838b7a5dac7eada0117f5.jpg"
    },
    { id: 4,
        fullName: "Carlos Sanchez",
        URL: "https://i.pinimg.com/736x/8e/72/cc/8e72ccddf7f836088b4d432efbd320d9.jpg"
    },
    { id: 5,
        fullName: "Ana Gomez",
        URL: "https://i.pinimg.com/736x/9a/5b/07/9a5b079a7baad7d7d7264fef1ffbc91f.jpg"
    }
];

const container = document.getElementById("container");

const nuevoTitulo = document.createElement("h1");
nuevoTitulo.textContent = "Lista de Usuarios";
container.appendChild(nuevoTitulo);

listContainer.forEach((item) => {
    const div = document.createElement("div");
    const img = document.createElement("img");
    img.src = item.URL;
    const texto= document.createElement("p");
    texto.textContent = item.fullName;

    div.appendChild(img);
    div.appendChild(texto);
    container.appendChild(div);
});