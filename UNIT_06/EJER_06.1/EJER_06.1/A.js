// Bloque 1: Iteración y Transformación
// Ejercicio 1.1
libros.forEach(libro => {
    console.log(`El libro ${libro.titulo} tiene ${libro.paginas} páginas.`);
});

// Ejercicio 1.2
const titulosYAutores = libros.map(({ titulo, autor }) => ({ titulo, autor }));

// Bloque 2: Filtrado y Búsqueda
// Ejercicio 2.1
const librosDeFiccion = libros.filter(libro => libro.categoria === "Ficción");

// Ejercicio 2.2
const libroBarato = libros.find(libro => libro.precio <= 15.00);

// Bloque 3: Acumulación y Condición
// Ejercicio 3.1
const totalPaginas = libros.reduce((acumulador, libro) => acumulador + libro.paginas, 0);

// Ejercicio 3.2
const todosSonLargos = libros.every(libro => libro.paginas > 200);
const algunoEsCaro = libros.some(libro => libro.precio > 28.00);

// Bloque 4: La Prueba Final (Encadenamiento)
// Ejercicio 4.1
const resultadoCadena = libros
    .filter(libro => libro.paginas > 400)
    .map(libro => libro.titulo)
    .join(" | ");