const alumnos= ['Fernanada','Sofia','Mariana'];
const notas = [9,5,7]; 

 /*const alumnosreprobados= alumnos.filter((elemento,posicion)=>{
    if (notas[posicion]<6)
   return true; 

 });*/


  const alumnosreprobados= alumnos.filter((elemento,posicion) => (notas[posicion]<6));


 console.log(alumnos)
 console.log("alumnos reprobados: "+ alumnosreprobados); 