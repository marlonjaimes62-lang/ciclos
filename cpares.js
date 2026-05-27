let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++) {

    let numero = parseInt(prompt("Ingrese un número"));

    if (numero % 2 === 0) {

        pares++;

    } else {

        impares++;
    }
}

alert("Cantidad de pares: " + pares);
alert("Cantidad de impares: " + impares);