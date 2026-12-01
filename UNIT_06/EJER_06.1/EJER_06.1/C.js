// Ejercicio 1: El problema de los números
// 1. Sin argumentos ordena como strings (alfabéticamente: -5, 0, 100, 12, 28, 32, 5) **Tarea:**
// 1. Usa `.sort()` sin argumentos y observa qué pasa.
// 2. Corrige el código usando una **función de comparación** para ordenar las temperaturas de **menor a mayor**.
// 💡 Pista
// Recuerda que para números necesitas la fórmula `(a, b) => a - b`.

const ordenIncorrecto = [...temperaturas].sort();

// 2. Ordenación numérica correcta (menor a mayor)
const temperaturasOrdenadas = [...temperaturas].sort((a, b) => a - b);


// Ejercicio 2: El Ranking de Jugadores
// **Escenario:** Tienes una lista de jugadores con sus puntajes. Quieres mostrar quién va ganando (el puntaje más alto primero).
// 
// const jugadores = [
//   { nombre: "Erik", puntos: 450 },
//   { nombre: "Valeria", puntos: 980 },
//   { nombre: "Matias", puntos: 120 },
//   { nombre: "Sandra", puntos: 750 }
// ];
// 
// **Tarea:**
// 1. Crea un **nuevo array** llamado `ranking` con los jugadores ordenados de **mayor a menor** puntaje (orden descendente).
// 2. Comprueba con `console.log(jugadores)` que el array original **no ha cambiado**.
// 💡 Pista
// Para orden descendente (el más grande primero), la resta debe ser al revés: `b.puntos - a.puntos`

const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos);
console.log(jugadores); // Se mantiene intacto


// Ejercicio 3: El Diccionario Corregido
// **Escenario:** Tienes una lista de nombres de alumnos que incluyen tildes y caracteres especiales. Debes ordenarlos alfabéticamente de forma correcta para un listado oficial.
// 
// const alumnos = ["Íñigo", "Álvaro", "Berenice", "Ángela", "Niño", "Ñandú"];
// 
// **Tarea:**
// 1. Crea un **nuevo array** llamado `listadoOficial` con los alumnos ordenados alfabéticamente de la **A** a la **Z**, sin modificar `alumnos`.
// 2. Asegúrate de que “Álvaro” y “Ángela” aparezcan al principio y la “Ñ” después de la “N”.

const listadoOficial = [...alumnos].sort((a, b) => a.localeCompare(b, "es"));