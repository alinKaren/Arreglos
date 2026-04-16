const notasAlumnos = [10 , 6.5, 8 ,7.5]; 


let sumaNotas = 0; 
for(let notas of notasAlumnos ){
    //console.log(notas); 
    sumaNotas+=notas; 
    console.log("La suma de las nota es: " +sumaNotas.toFixed(2)); 
}

const valorMedia= sumaNotas/notasAlumnos.length; 
console.log(`La media es: ${valorMedia.toFixed(2)}`); 


