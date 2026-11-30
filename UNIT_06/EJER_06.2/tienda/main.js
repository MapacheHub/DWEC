import { productos } from './productos.js';
import {
    agregarProducto,
    actualizarProducto,
    eliminarProducto,
    reponerStock,
    venderProducto,
    alternarOferta,
    aplicarDescuentoCategoria,
    obtenerProductoPorId,
    buscarProductosPorNombre,
    filtrarPorCategoria,
    obtenerProductosEnOferta,
    obtenerProductosAgotados,
    ordenarProductos,
    contarPorCategoria,
    calcularValorAlmacen,
    obtenerProductoMasCaro,
    obtenerResumenTienda,
    validarProducto,
} from './servicio-productos.js';

const nombres = (lista) => lista.map((p) => p.nombre);

// ==========================================
// 1. PRUEBAS DE BUSCAR Y FILTRAR
// ==========================================
console.log('--- obtenerProductoPorId ---');
// Espero: Monitor 27"
console.log(obtenerProductoPorId(productos, '3')?.nombre);
// Caso límite (ID inexistente). Espero: null
console.log(obtenerProductoPorId(productos, 999));

console.log('\n--- buscarProductosPorNombre ---');
// Espero: ['Monitor 27"', 'Monitor 24"']
console.log(nombres(buscarProductosPorNombre(productos, 'monitor')));
// Caso límite (texto vacío). Espero: los 8 productos
console.log(buscarProductosPorNombre(productos, '   ').length);

console.log('\n--- filtrarPorCategoria ---');
// Espero: ['Auriculares Bluetooth', 'Altavoces 2.1']
console.log(nombres(filtrarPorCategoria(productos, 'Audio')));
// Caso límite ('Todas'). Espero: los 8 productos
console.log(filtrarPorCategoria(productos, 'Todas').length);

console.log('\n--- obtenerProductosEnOferta ---');
// Espero: ['Ratón inalámbrico', 'Auriculares Bluetooth', 'Monitor 24"']
console.log(nombres(obtenerProductosEnOferta(productos)));
// Caso límite (lista vacía). Espero: []
console.log(obtenerProductosEnOferta([]));

console.log('\n--- obtenerProductosAgotados ---');
// Espero: ['Ratón inalámbrico', 'Webcam HD']
console.log(nombres(obtenerProductosAgotados(productos)));
// Caso límite (lista vacía). Espero: []
console.log(obtenerProductosAgotados([]));

// ==========================================
// 2. PRUEBAS DE ORDENAR
// ==========================================
console.log('\n--- ordenarProductos ---');
// Espero: ['Alfombrilla XL', 'Ratón inalámbrico', 'Webcam HD', ...]
console.log(nombres(ordenarProductos(productos, 'precio', 'asc')));
// Caso límite (orden descendente por stock). Espero: primero 'Alfombrilla XL' (25 uds)
console.log(ordenarProductos(productos, 'stock', 'desc')[0]);

// ==========================================
// 3. PRUEBAS DE CAMBIAR
// ==========================================
console.log('\n--- agregarProducto ---');
// Espero: 9 productos y el último tiene id: 9 y nombre 'Hub USB-C'
const conNuevo = agregarProducto(productos, {
    nombre: 'Hub USB-C',
    categoria: 'Accesorios',
    precio: 29.95,
    stock: 10,
});
console.log(conNuevo.length, conNuevo.at(-1));

console.log('\n--- actualizarProducto ---');
// Espero: Teclado mecánico con precio 49.9
const actualizado = actualizarProducto(productos, '1', { precio: 49.9 });
console.log(obtenerProductoPorId(actualizado, 1));
// Caso límite (ID no existe). Espero: sin cambios (precio sigue en 59.9)
console.log(obtenerProductoPorId(actualizarProducto(productos, 99, { precio: 10 }), 1).precio);

console.log('\n--- eliminarProducto ---');
// Espero: 7 productos (sin el id 8)
console.log(eliminarProducto(productos, '8').length);
// Caso límite (ID no existe). Espero: 8 productos
console.log(eliminarProducto(productos, 88).length);

console.log('\n--- reponerStock ---');
// Espero: Ratón inalámbrico pasa de 0 a 5 unidades
const repuesto = reponerStock(productos, '2', 5);
console.log(obtenerProductoPorId(repuesto, 2).stock);
// Caso límite (cantidad negativa). Espero: sigue en 0
console.log(obtenerProductoPorId(reponerStock(productos, 2, -3), 2).stock);

console.log('\n--- venderProducto ---');
// Espero: Monitor 27" pasa de 4 a 2 unidades
const vendido = venderProducto(productos, '3', 2);
console.log(obtenerProductoPorId(vendido, 3).stock);
// Caso límite (vender más del stock disponible: 10 > 4). Espero: sigue en 4
console.log(obtenerProductoPorId(venderProducto(productos, 3, 10), 3).stock);

console.log('\n--- alternarOferta ---');
// Espero: Teclado mecánico pasa de false a true
const enOferta = alternarOferta(productos, '1');
console.log(obtenerProductoPorId(enOferta, 1).enOferta);

console.log('\n--- aplicarDescuentoCategoria ---');
// Espero: Alfombrilla XL (15€) con 10% descuento -> 13.5€ y enOferta: true
const rebajados = aplicarDescuentoCategoria(productos, 'Accesorios', 10);
console.log(obtenerProductoPorId(rebajados, 8));
// Caso límite (porcentaje inválido 120%). Espero: precio sigue en 15€
console.log(obtenerProductoPorId(aplicarDescuentoCategoria(productos, 'Accesorios', 120), 8).precio);

// ==========================================
// 4. PRUEBAS DE RESUMIR
// ==========================================
console.log('\n--- contarPorCategoria ---');
// Espero: { Accesorios: 1, Audio: 2, Monitores: 2, Periféricos: 3 }
console.log(contarPorCategoria(productos));

console.log('\n--- calcularValorAlmacen ---');
// Espero: 2793.53
console.log(calcularValorAlmacen(productos));
// Caso límite (lista vacía). Espero: 0
console.log(calcularValorAlmacen([]));

console.log('\n--- obtenerProductoMasCaro ---');
// Espero: Monitor 27" (289€)
console.log(obtenerProductoMasCaro(productos));
// Caso límite (lista vacía). Espero: null
console.log(obtenerProductoMasCaro([]));

console.log('\n--- obtenerResumenTienda ---');
// Espero: { totalProductos: 8, totalUnidades: 60, valorAlmacen: 2793.53, enOferta: 3, agotados: 2, porCategoria: ... }
console.log(obtenerResumenTienda(productos));

// ==========================================
// 5. PRUEBAS DE VALIDAR
// ==========================================
console.log('\n--- validarProducto ---');
// Espero: [] (sin errores)
console.log(
    validarProducto({
        nombre: 'Cable HDMI',
        categoria: 'Accesorios',
        precio: 9.99,
        stock: 15,
        enOferta: false,
    })
);
// Caso límite (múltiples errores). Espero: 4 mensajes de error
console.log(
    validarProducto({
        nombre: '   ',
        categoria: 'Inventada',
        precio: -5,
        stock: 2.5,
    })
);

// ==========================================
// 4.3 · COMPROBACIÓN FINAL DE INMUTABILIDAD
// ==========================================
console.log('\n--- ¿Datos originales intactos? ---');
console.table(productos);