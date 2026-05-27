const TOTAL_ESTUDIANTES = 5;

console.log("=== REGISTRO DE NOTAS Y PROMEDIOS ===");

for (let i = 1; i <= TOTAL_ESTUDIANTES; i++) {
    
    let nombre = prompt("Ingrese el nombre del estudiante número " + i + ":");
    
    if (nombre === null || nombre === "") {
        nombre = "Estudiante " + i;
    }

    let nota1 = parseFloat(prompt("Ingrese la Nota 1 para " + nombre + ":"));
    let nota2 = parseFloat(prompt("Ingrese la Nota 2 para " + nombre + ":"));
    let nota3 = parseFloat(prompt("Ingrese la Nota 3 para " + nombre + ":"));

    let promedio = (nota1 + nota2 + nota3) / 3;

    let estado = "";
    if (promedio >= 3.0) {
        estado = "APROBADO";
    } else {
        estado = "REPROBADO";
    }

    console.log("Estudiante: " + nombre);
    console.log("Notas: [" + nota1 + ", " + nota2 + ", " + nota3 + "]");
    console.log("Promedio Final: " + promedio.toFixed(1)); 
    console.log("Estado: " + estado);
}

console.log("Fin del registro de notas.");
