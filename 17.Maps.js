const notas = [7,8,3,7,5,6,9]; 

/* const notasActualizadas = notas.map((nota)=>{
 notaNueva= nota/2; 
if (notaNueva<3)
    notaNueva = 3; 
return notaNueva; 
}); */


const notasActualizadas = notas.map((nota)=>{
     //operador ternario  
notaNueva= (nota/2)<3 ? 3 : (nota/2);
return notaNueva; 
}); 
console.log(notasActualizadas); 

