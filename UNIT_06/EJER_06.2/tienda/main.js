import { productos } from './productos.js';
import { productosAgotados, obtenerProductoPorId } from './servicio-productos.js';

console.log('--- productosAgotados ---');
// Espero: Ratón inalámbrico y Webcam HD
console.log(productosAgotados(productos));
// Caso límite. Espero: []
console.log(productosAgotados([]));

console.log('--- obtenerProductoPorId ---');
// Espero: el Monitor 27"
console.log(obtenerProductoPorId(productos, '3'));
// Caso límite. Espero: null
console.log(obtenerProductoPorId(productos, 99));

// Ver solo los nombres de una lista de productos
const nombres = (lista) => lista.map((producto) => producto.nombre);
console.log(nombres(productosEnOferta(productos)));

// Ver la lista como una tabla
console.table(ordenarProductos(productos, 'precio'));

console.log('--- ¿Datos originales intactos? ---');
console.table(productos); // deben aparecer exactamente igual que en productos.js