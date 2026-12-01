// Ejercicio 1: El problema de los números
// 1. Sin argumentos ordena como strings (alfabéticamente: -5, 0, 100, 12, 28, 32, 5)
const ordenIncorrecto = [...temperaturas].sort();

// 2. Ordenación numérica correcta (menor a mayor)
const temperaturasOrdenadas = [...temperaturas].sort((a, b) => a - b);

// Ejercicio 2: El Ranking de Jugadores
const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos);
console.log(jugadores); // Se mantiene intacto

// Ejercicio 3: El Diccionario Corregido
const listadoOficial = [...alumnos].sort((a, b) => a.localeCompare(b, "es"));