const SALDO_INICIAL = 1000; 
let saldoActual = SALDO_INICIAL;

console.log("=== BIENVENIDO AL CAJERO AUTOMÁTICO ===");
console.log("Saldo inicial disponible: $" + saldoActual);

while (saldoActual > 0) {
    
    let entrada = prompt("SALDO ACTUAL: $" + saldoActual + "\n\n¿Cuánto dinero deseas retirar?");

    if (entrada === null || entrada === "") {
        console.log("Operación cancelada por el usuario.");
        break; 
    }

    let cantidad = parseInt(entrada);

    if (isNaN(cantidad) || cantidad <= 0) {
        console.log("Error: Por favor, ingrese un monto válido.");
        alert("Error: Por favor, ingrese un monto válido.");
        continue; 
    }

    if (cantidad > saldoActual) {
        console.log("Error: Fondos insuficientes. No puedes retirar $" + cantidad + ". Tu saldo es: $" + saldoActual);
        alert("Error: Fondos insuficientes.\nNo puedes retirar más de $" + saldoActual);
    } else {
        saldoActual = saldoActual - cantidad;
        console.log("¡Retiro exitoso! Retiraste: $" + cantidad + " | Saldo restante: $" + saldoActual);
    }
}

if (saldoActual === 0) {
    console.log("Tu saldo ha llegado a $0. Gracias por utilizar el cajero.");
    alert("Su saldo ha llegado a $0.\nGracias por utilizar el cajero automático.");
} else {
    console.log("Cajero cerrado. Gracias por su visita.");
}
