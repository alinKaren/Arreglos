/* const lisAlumnos =  [['Ana','Maria', 'Marco', 'Bruno','Salvador', 'Javier','Lupita'],
                     [9,9.4,9.3,9.8,8.9,8.8,9.1],
                     [],
                     [],
                     ["Estudiante","Trabajador","Estudiante"]]; */

                      const lisAlumnos =  [['Ana','Maria', 'Marco', 'Bruno','Salvador', 'Javier','Lupita'],
                     [9,9.4,9.3,9.8,8.9,8.8,9.1]];
                
                     //Destruccturacion de arreglos1
                     //const[listAlumnos,listNotas,...resto]= lisAlumnos; 
                     //Destruccturacion de arreglos2
                     const[listAAlumnos,listNotas]= lisAlumnos; 
                     console.log(listAAlumnos);
                     console.log(listNotas);
                     //console.log(resto);
                     
                      console.log("********************"); 
                     const nombreAlumno='Ana'; 

                     // if (lisAlumnos[0].includes(nombreAlumno)){
                         if (listAAlumnos.includes(nombreAlumno)){
                        console.log("Alumno Encontrado"); 
                        //const posicionAlumno = lisAlumnos[0].indexOf(nombreAlumno);
                        const posicionAlumno = listAAlumnos.indexOf(nombreAlumno);
                        console.log("Indice: "+ posicionAlumno);
                        //const notas = lisAlumnos[1][posicionAlumno];
                        const notas = listNotas[posicionAlumno];//posición de matriz 
                        console.log("Calificación: "+ notas);
                      }else{
                        console.log("Alumno NO Encontrado"); 
                      }