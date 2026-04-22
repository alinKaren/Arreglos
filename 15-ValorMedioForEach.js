const notasAlumnos = [10,6.5,8,7.5]; 


//For Clasico 
for (let i=0; i<notasAlumnos.length; i++){
console.log("For Clasico:  " + notasAlumnos[i]); 
}

//"Por cada elemento que esté dentro de notasAlumnos, asígnale el nombre notas e imprímelo".
console.log("******ForOf*******"); 
for(let calificacion of notasAlumnos){
    console.log(calificacion); 
}

 console.log("******ForEach*******"); 
//Oye, arreglo, ejecuta esta función para cada uno de tus elementos".
//ForEach es una fucion anomina no lleva nombre la fucion y puede llevar o no parametros
notasAlumnos.forEach(function(notitas){
console.log(notitas); 
});  

 console.log("******ForEach con suma *******"); 

let sumaNotas = 0; 
//Oye, arreglo, ejecuta esta función para cada uno de tus elementos".
notasAlumnos.forEach(function(nota,posicion){//funciones callback hace una operacion y luego llama 
sumaNotas += nota; 
console.log(sumaNotas); 
console.log(posicion); 
}); 

let valorMedio=sumaNotas/notasAlumnos.length; 
console.log(`El arreglo es : ${notasAlumnos}, la media es: ${sumaNotas}`); 

 