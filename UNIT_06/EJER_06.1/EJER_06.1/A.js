// Bloque 1: Iteración y Transformación
// Ejercicio 1.1 ### El Clásico (**.forEach()**)

// **Tarea:** Recorre el *array* `libros` y **muestra en la consola** un mensaje para cada uno que diga: `"El libro [TITULO] tiene [PAGINAS] páginas."`
// **Requisito:** Solo se necesita imprimir. No se debe crear ni devolver un nuevo *array*.
// 💡 Pista
// Usa una Arrow Function dentro del `.forEach()`

libros.forEach(libro => {
    console.log(`El libro ${libro.titulo} tiene ${libro.paginas} páginas.`);
});


// Ejercicio 1.2 ### La Conversión (**.map()**)
// **Tarea:** Crea un **nuevo *array*** llamado `titulosYAutores` que contenga objetos, pero que **solo incluyan** las propiedades `titulo` y `autor` de cada libro.
// **Requisito:** El resultado debe ser un nuevo *array* de 5 elementos.
// 💡 Pista
// Asegúrate de que la función `.map()` devuelva el nuevo objeto `{ titulo, autor }`

const titulosYAutores = libros.map(({ titulo, autor }) => ({ titulo, autor }));


// Bloque 2: Filtrado y Búsqueda
// Ejercicio 2.1 ### El Buscador de Género (**.filter()**)
// **Tarea:** Crea un **nuevo *array*** llamado `librosDeFiccion` que contenga **solo** los objetos de los libros cuya `categoria` sea `"Ficción"`.
// **Requisito:** El *array* resultante debe tener menos elementos que el original (solo 2).
// 💡 Pista
// La función debe devolver `true` o `false` para indicar si el elemento pasa o no el filtro.

const librosDeFiccion = libros.filter(libro => libro.categoria === "Ficción");


// Ejercicio 2.2 ### El Buscador Rápido (**.find()**)
// **Tarea:** Encuentra y almacena en la variable `libroBarato` el **primer libro** que tenga un `precio` **menor o igual a 15.00**.
// **Requisito:** El resultado debe ser un **único objeto**, no un *array*.
// 💡 Pista
// Este método deja de iterar tan pronto como encuentra el primer match.

const libroBarato = libros.find(libro => libro.precio <= 15.00);


// Bloque 3: Acumulación y Condición
// Ejercicio 3.1 ### El Acumulador de Páginas (**.reduce()**)
// **Tarea:** Calcula la **suma total** de las páginas de todos los libros en el *array* y almacena el resultado en la variable `totalPaginas`.
// **Requisito:** Usa el segundo argumento de `.reduce()` para establecer el valor inicial del acumulador en `0`.
// 💡 Pista
// El acumulador (el primer parámetro) debe sumar la propiedad `paginas` del elemento actual (el segundo parámetro).

const totalPaginas = libros.reduce((acumulador, libro) => acumulador + libro.paginas, 0);


// Ejercicio 3.2 ### El Validador (**.every()** y **.some()**)
// **Tarea A (**.every()**):** Comprueba si **TODOS** los libros tienen más de 200 páginas. Almacena el resultado en `todosSonLargos`.
// **Tarea B (**.some()**):** Comprueba si **AL MENOS UNO** de los libros tiene un precio superior a 28.00. Almacena el resultado en `algunoEsCaro`.
// 💡 Pista
// Estos métodos devuelven un valor booleano (`true` o `false`).

const todosSonLargos = libros.every(libro => libro.paginas > 200);
const algunoEsCaro = libros.some(libro => libro.precio > 28.00);


// Bloque 4: La Prueba Final (Encadenamiento)
// Ejercicio 4.1 ### Encadenando el Flujo
// **Tarea:** Realiza las siguientes tres operaciones en una sola línea de código, usando encadenamiento:
// 1. **Filtra** los libros que tengan **más de 400 páginas**.
// 2. **Mapea** el resultado para obtener **solo** el `titulo` de esos libros.
// 3. **Une** (con `.join()`) esos títulos en una sola cadena de texto separada por `" | "` (espacio, barra vertical, espacio).
// **Requisito:** La variable `resultadoCadena` debe ser un *string*.
// 💡 Pista
// El orden de los métodos es crucial: `.filter()` → `.map()` → `.join()`

const resultadoCadena = libros
    .filter(libro => libro.paginas > 400)
    .map(libro => libro.titulo)
    .join(" | ");