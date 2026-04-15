const notas = [10,9,8.7,9]; 
console.log(notas); 

let media = (notas[0]+notas[1]+notas[2]+notas[3])/notas.length;  
console.log ("La media es: "+ media.toFixed(2)); 
notas.pop(); //quita el iltimo elmento del arreglo 
notas.shift();

console.log(notas); 

media = (notas[0]+notas[1])/notas.length; 
console.log("La nueva media es: " + media.toFixed(2)); 