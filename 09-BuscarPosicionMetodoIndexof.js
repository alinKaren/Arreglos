const lisAlumnos =  [['Ana','Maria', 'Marco', 'Bruno','Salvador', 'Javier','Lupita'],
                     [9,9.4,9.3,9.8,8.9,8.8,9.1]];  
                     
                     const nombreAlumno='Ana'; 

                      if (lisAlumnos[0].includes(nombreAlumno)){
                        console.log("Alumno Encontrado"); 
                        const posicionAlumno = lisAlumnos[0].indexOf(nombreAlumno);
                        console.log("Indice"+ posicionAlumno);
                        const notas = lisAlumnos[1][posicionAlumno];
                        console.log("Calificación"+ notas);
                      }else{
                        console.log("Alumno NO Encontrado"); 
                      }