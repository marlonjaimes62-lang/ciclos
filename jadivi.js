let numeroSecreto = Math.floor(Math.random() * 20) + 1;

let intento = 0;

while (intento !== numeroSecreto) {

    intento = parseInt(prompt("Adivine el número entre 1 y 20"));

    if (intento > numeroSecreto) {

        alert("El número secreto es menor");

    } else if (intento < numeroSecreto) {

        alert("El número secreto es mayor");

    } else {

        alert("¡Correcto! Adivinaste el número");
    }
}