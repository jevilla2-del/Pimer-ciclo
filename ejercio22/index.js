"use strict";
function inputItems(size) {
    let nums = [];
    let i=0;
while(i<size){
    let num=Number(prompt("Input element: "));
    nums.push(num);
    i++;
}
return nums;
}
let totalItems=Number(prompt("Input el tamaño del array: "));
let result=inputItems(totalItems);
alert(result)