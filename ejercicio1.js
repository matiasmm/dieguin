/**
 * Obtener el promedio de una lista de numeros.
 * 
 * Ejemplo 1:
 *     Entrada: node ejercicio1.js 10,20,30,40,50
 * 
 *     Salida: 20
 * 
  * Ejemplo 2:
 *     Entrada: node ejercicio1.js 3,4
 * 
 *     Salida: 3.5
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

