/**
 * Recibis como entrada un array de numeros, buscar el mayor de todos y mostrarlo por consola.
 *
 * Ejemplo 1:
 *     Entrada: node ejercicio3.js 10,20,100,40,50
 * 
 *     Salida: 100
 * 
  * Ejemplo 2:
 *     Entrada: node ejercicio3.js 3,4
 * 
 *     Salida: 4
 */

const numeros = process.argv[2].split(",").map(Number);

console.log("Lista de numeros recibida:", numeros);

// ACA ABAJO VA TU CODIGO