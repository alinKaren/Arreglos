const seccionA = [10,5,9,7,8,6,8,8]; 
const seccionB = [10,6,9,7,6,10,8,8];  
const seccionC = [10,5,9,9,8,6,9,8];   

const sumaSeccion = (list) =>{
    return list.reduce((previo, actual) => {
        return previo+actual;
},0);
};
console.log(sumaSeccion); 
console.log(sumaSeccion(seccionA));


//otro modo de reducir el código
const sumaSeccionListas = (list) =>{
    return list.reduce((acumulador, numeroActual) => acumulador+numeroActual,0);
};

sumaTotal =(sumaSeccionListas(seccionA)+sumaSeccionListas(seccionB)+sumaSeccionListas(seccionC));
totalElementos= seccionA.length+seccionB.length+seccionC.length;

media = sumaTotal/totalElementos;

console.log("Suma total es : " + sumaTotal + " La media es: "+ media.toFixed(2)); 
 


//valorPrevio es el acumulador (la suma que se va llevando) y
//  valorActual es cada número del arreglo que se va sumando. 
// El 0 al final es el valor inicial de la suma.
/* const suma = seccionA.reduce((previo,actual)=>{
    return previo+actual;    
},0)
 */
/* const sumaSeccion = (list)=>{
const suma = seccionA.reduce((previo,actual)=>{
    return previo+actual;    
},0) 
} */

