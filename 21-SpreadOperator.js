const notasIniciales = [10,20,30,]; 
const notasFinales = notasIniciales; 

notasFinales.push(10); 

//Si queremos asignar un valor a un arreglo en este ejemplo lo que hariamos 
// es modificar ambos arreglos ya que se trata distinto por ser arrgelo y no dato primitivo

console.log(notasIniciales); 
console.log(notasFinales); 

console.log("***********"); 

//Ejemplo de spread operator… (u operador de extensión). con arreglos 

const notasInicial = [10,20,30]; 
const notasFinal = [...notasInicial]; //copia el arreglo y lo asigna a la variable notasFinales
 
notasFinal.push(10);
console.log(notasInicial); 
console.log(notasFinal); 
