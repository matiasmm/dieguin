/**
 * Obtener el promedio de una lista de numeros.
 * 
 * Entrada ejemplo: node ejercicio1.js 10,20,30
 * 
 * Salida: 20
 * 
 * 
 */


const numeros = process.argv[2].split(",").map(Number);

;if (numeros.length === 0) {
    console.log("Por favor, proporciona una lista de números separados por comas.");
    process.exit(1);
}

console.log("Lista de numeros recibida:", numeros);

// ACA ABAJO VA TU CODIGO

