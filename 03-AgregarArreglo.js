const notas = [10,9,8.7,9]; 
console.log(notas); 


let media1 = (notas[0]+notas[1]+notas[2]+notas[3])/notas.length;
console.log(`La media es:  ${media1.toFixed(2)}`); 

notas.push(10); //Agrega al final del arreglo
notas.unshift(19); //Agrega al principio del arreglo 
console.log(notas); 

let media2 = (notas[0]+notas[1]+notas[2]+notas[3]+notas[4]+notas[5])/notas.length;
console.log(`La nueva media es:  ${media2.toFixed(2)}`); 