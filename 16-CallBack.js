const listNombres = ["Ana", "Bernardo","Luis"]; 

//funcion anómina como argumento 
 console.log("** ForEach-Función anómima **");   
listNombres.forEach(function(nombre){
console.log(nombre);
});
 console.log("** ForEach-Función Flecha**");  
//Función arrow o función de flecha 
listNombres.forEach((nombre)=>{
    console.log(nombre);
})

 console.log("**Otra Expresion de ForEach Función Flecha**"); 
//Función arrow o función de flecha 
listNombres.forEach((nombre)=>console.log(nombre)); 

//Declaracion de función normal 
 console.log("**Declaración de funcioón normal**");
 function imprimeNombres(nombre){
    console.log(nombre)
 }  
 listNombres.forEach(imprimeNombres); 