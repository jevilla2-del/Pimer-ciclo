let celular = "0877852635";

function modificarNumero(textoNumero) {
  let listaDigitos = textoNumero.split("");
  let digitoInicial = listaDigitos[0];
  let digitosRestantes = listaDigitos.slice(1);

  for (let i = 0; i < digitosRestantes.length; i++) {
    digitosRestantes[i] = Number(digitosRestantes[i]) + 1;
  }

  let numeroFinal = digitoInicial + digitosRestantes.join("");
  return numeroFinal;
}

// Mostrar resultado en una ventana emergente
alert(modificarNumero(celular));
