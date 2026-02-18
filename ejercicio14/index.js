"use strict";
//ingresar si desea cafe 
// si la repuesta es si ; preguntar cuantas cucharadas de azucar 
// si la repuesta es no ;mostar un mensaje que diga "tenga un buen dia"

let deseaCafe;
let contador=1;

do{
    deseaCafe = prompt("porfavor ingresar la repuesta correcta: ¿desea cafe? (si/no");
    if(deseaCafe == "si"){
    contador++;
    alert("agregue una cucharada mas,su total es"+contador);
}

}while(deseaCafe !== "si" )

alert("su total de cuchaaradas es:"+contador);
    


