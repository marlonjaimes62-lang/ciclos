let totalAcumulado = 0;
let continuarComprando = true;
let contadorProductos = 0;

console.log("=== SIMULADOR DE VENTAS ===");

while (continuarComprando) {
    contadorProductos++;

    let entradaPrecio = prompt("Ingrese el precio del producto #" + contadorProductos + ":\n(O presione Cancelar si ya terminó de comprar)");

    if (entradaPrecio === null || entradaPrecio === "") {
        console.log("Registro de productos finalizado.");
        break; 
    }

    let precio = parseFloat(entradaPrecio);

    if (isNaN(precio) || precio <= 0) {
        alert("Error: Por favor, ingrese un precio válido.");
        contadorProductos--;
        continue; 
    }

    totalAcumulado = totalAcumulado + precio;
    console.log("Producto #" + contadorProductos + " registrado: $" + precio);
    console.log("Subtotal actual: $" + totalAcumulado);

    continuarComprando = confirm("¿Desea registrar otro producto?");
}

console.log("-----------------------------------------");
console.log("Subtotal de la compra: $" + totalAcumulado);

let descuento = 0;
let totalFinal = totalAcumulado;

if (totalAcumulado > 100000) {
    descuento = totalAcumulado * 0.10;
    totalFinal = totalAcumulado - descuento;
    console.log("¡Felicidades! Aplica un descuento del 10%: -$" + descuento);
} else {
    console.log("No aplica descuento (compras menores o iguales a $100.000).");
}

console.log("TOTAL A PAGAR: $" + totalFinal);
console.log("-----------------------------------------");

alert("Resumen de compra:\n\nSubtotal: $" + totalAcumulado + "\nDescuento: $" + descuento + "\nTotal Final: $" + totalFinal);
