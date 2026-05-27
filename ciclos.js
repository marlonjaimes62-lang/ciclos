for (let numero = 1; numero <= 50; numero++) {
    if (numero <= 1) continue;

    let esPrimo = true;

    for (let divisor = 2; divisor < numero; divisor++) {
        if (numero % divisor === 0) {
            esPrimo = false;
            break; 
        }
    }

    if (esPrimo) {
        console.log(`El número ${numero} es primo`);
    }
}

