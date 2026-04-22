const listNombres = ['karla SUSANA', 'Maria JosefiNA', 'Fernanda GuADALUPE']; 


/* const nombresCorregidos=listNombres.map((alumno)=>{
    return alumno.toUpperCase(); 
});
console.log(nombresCorregidos);  */

/* const nombresCorregidos=listNombres.map((alumno)=> alumno.toUpperCase()); 
console.log(nombresCorregidos);  */

const nombresCorregidos=listNombres.map((alumno,posiscion)=> {
    console.log(posiscion);
    return alumno.toUpperCase();
}); 
console.log(nombresCorregidos); 
