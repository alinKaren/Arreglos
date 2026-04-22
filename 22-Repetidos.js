const alumnos=['Lupita','Lupita', 'Ana','jose','josue']; 


//quita de la lista del arreglo los elementos repetidos
const conjunto1 = new Set([1,1,1,2,3,4,0,5,]); 
console.log(conjunto1); 


const conjunto2 = new Set(['Lupita','Lupita', 'Ana','jose','josue']); 
console.log(conjunto2); 


const conjunto3 = new Set(alumnos); 
console.log(conjunto3); 
  

const nuevaLista = [...alumnos]; 
console.log("Nuevo arreglo "+ nuevaLista);  


const alumnitos = [...(new Set(alumnos))]; 
console.log(alumnitos);  