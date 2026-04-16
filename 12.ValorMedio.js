const listnotas =  [10,9,7.9,8.5,8.3,8.9,8.7,7.9]; 
let sumanotas = 0; 

for (let i = 0; i<listnotas.length; i++){
    console.log(`*****${listnotas[i]}`); 
} 

for (let posicion = 0; posicion<listnotas.length; posicion=posicion+1){
     sumanotas = sumanotas+listnotas[posicion]; 
     sumanotas += listnotas[posicion];  
}
//la media Aritmetica es la suma de todos los valores entre el numero de valores toatles  
const mediaAritmetica=sumanotas/listnotas.length;
console.log("Suma de notas: " + sumanotas); 
