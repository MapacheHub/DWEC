// main.js
// =====================================================================
// Conecta los botones con el servicio y con la vista. Cada ejercicio:
//   1. Lee los datos de la página (inputs, selects).
//   2. Llama a la función del servicio.
//   3. Inserta lo que devuelve con las funciones de la vista.
// =====================================================================

import { productos, CATEGORIAS } from './productos.js';
// Importa aquí las funciones del servicio que vayas necesitando
import { valorAlmacen, precioMedio, productoMasCaro, contarPorCategoria, productosAgotados, productosEnOferta, obtenerProductoPorId, buscarProductos, filtrarPorCategoria, ordenarProductos, resumenTienda, validarProducto, agregarProducto, eliminarProducto, venderProducto, reponerStock, aplicarDescuento, cambiarOferta, } from './servicio-productos.js';
// Importa aquí las funciones de la vista que vayas necesitando
import { formatearPrecio, crearElemento, mostrarLista, mostrarPares, mostrarTablaPares, rellenarSelect, marcarResultado, pintarTabla, filaDe, ponerInsignia, mostrarMensaje, } from './vista.js';

// El estado de la tienda. Empieza con los productos originales y, cada vez
// que una función del servicio devuelva una lista nueva, la guardaremos aquí.
let inventario = productos;

// Atajo para no repetir document.getElementById(...)
const $ = (id) => document.getElementById(id);

// =====================================================================
// PARTE 1 · MOSTRAR LO QUE DEVUELVEN LAS FUNCIONES
// =====================================================================

// Ejercicio 1 · RESUELTO COMO MODELO
// addEventListener('click', función) ejecuta la función cada vez que se pulsa el botón
$('btn-valor').addEventListener('click', () => {
  const valor = valorAlmacen(inventario);                // 2. llamar al servicio
  $('salida-valor').textContent = formatearPrecio(valor); // 3. insertar lo que devuelve
});


// Ejercicio 2
$('btn-media').addEventListener('click', () => {
  const media = precioMedio(inventario);
  $('salida-media').textContent = formatearPrecio(media);
});


// Ejercicio 3
$('btn-caro').addEventListener('click', () => {
  const caro = productoMasCaro(inventario);
  $('salida-caro').textContent = caro
    ? `${caro.nombre} · ${formatearPrecio(caro.precio)}`
    : 'No hay productos';
});


// Ejercicio 4
$('btn-categorias').addEventListener('click', () => {
  const conteo = contarPorCategoria(inventario);
  const textos = Object.entries(conteo).map(([cat, num]) => `${cat}: ${num}`);
  mostrarLista($('lista-categorias'), textos);
});


// Ejercicio 5
$('btn-agotados').addEventListener('click', () => {
  const agotados = productosAgotados(inventario).map((p) => p.nombre);
  mostrarLista($('lista-agotados'), agotados, 'No hay productos agotados');
});


// Ejercicio 6
$('btn-ofertas').addEventListener('click', () => {
  const ofertas = productosEnOferta(inventario).map(
    (p) => `${p.nombre} · ${formatearPrecio(p.precio)}`
  );
  mostrarLista($('lista-ofertas'), ofertas);
});


// Ejercicio 7
$('btn-ficha').addEventListener('click', () => {
  const id = $('id-ficha').value;
  const prod = obtenerProductoPorId(inventario, id);
  if (!prod) {
    mostrarPares($('ficha'), [['Error', `No existe ningún producto con id ${id}`]]);
    return;
  }
  mostrarPares($('ficha'), [
    ['Nombre', prod.nombre],
    ['Categoría', prod.categoria],
    ['Precio', formatearPrecio(prod.precio)],
    ['Stock', `${prod.stock} uds.`],
    ['En oferta', prod.enOferta ? 'Sí' : 'No'],
  ]);
});


// Ejercicio 8
$('btn-buscar').addEventListener('click', () => {
  const texto = $('texto-busqueda').value;
  const encontrados = buscarProductos(inventario, texto).map(
    (p) => `${p.nombre} · ${formatearPrecio(p.precio)}`
  );
  mostrarLista($('lista-busqueda'), encontrados);
});


// Ejercicio 9
rellenarSelect($('select-categoria'), ['todas', ...CATEGORIAS]);
$('btn-filtrar').addEventListener('click', () => {
  const categoria = $('select-categoria').value;
  const filtrados = filtrarPorCategoria(inventario, categoria).map(
    (p) => `${p.nombre} · ${formatearPrecio(p.precio)}`
  );
  mostrarLista($('lista-filtrada'), filtrados);
});


// Ejercicio 10
document.querySelectorAll('.btn-ordenar').forEach((boton) => {
  boton.addEventListener('click', () => {
    const campo = boton.dataset.campo;
    const ordenados = ordenarProductos(inventario, campo).map((p) =>
      campo === 'stock'
        ? `${p.nombre} (${p.stock} uds.)`
        : `${p.nombre} · ${formatearPrecio(p.precio)}`
    );
    mostrarLista($('lista-ordenada'), ordenados);
  });
});


// Ejercicio 11
const ETIQUETAS_RESUMEN = {
  total: 'Productos',
  unidades: 'Unidades en stock',
  agotados: 'Agotados',
  enOferta: 'En oferta',
  valorAlmacen: 'Valor del almacén',
  precioMedio: 'Precio medio',
};

$('btn-resumen').addEventListener('click', () => {
  const resumen = resumenTienda(inventario);
  const cuerpo = $('tabla-resumen').querySelector('tbody') || $('tabla-resumen');
  const pares = Object.entries(resumen).map(([clave, valor]) => {
    const esPrecio = clave === 'valorAlmacen' || clave === 'precioMedio';
    return [ETIQUETAS_RESUMEN[clave] ?? clave, esPrecio ? formatearPrecio(valor) : valor];
  });
  mostrarTablaPares(cuerpo, pares);
});


// Ejercicio 12
rellenarSelect($('alta-categoria'), CATEGORIAS);
$('btn-alta').addEventListener('click', () => {
  const datos = {
    nombre: $('alta-nombre').value.trim(),
    categoria: $('alta-categoria').value,
    precio: Number($('alta-precio').value),
    stock: Number($('alta-stock').value),
  };

  const errores = validarProducto(datos);
  const salida = $('salida-alta');

  if (errores.length > 0) {
    salida.replaceChildren();
    const ul = document.createElement('ul');
    mostrarLista(ul, errores);
    salida.append(ul);
    marcarResultado(salida, false);
    return;
  }

  inventario = agregarProducto(inventario, datos);
  const creado = inventario[inventario.length - 1];
  salida.textContent = `Alta correcta: ${creado.nombre} con id ${creado.id}`;
  marcarResultado(salida, true);
});


// =====================================================================
// PARTE 2 · MODIFICAR LA TABLA DEL ALMACÉN
// =====================================================================

// Ejercicio 13
pintarTabla(inventario);


// Ejercicio 14
const marcarAgotados = () => {
  const idsAgotados = new Set(productosAgotados(inventario).map((p) => String(p.id)));
  document.querySelectorAll('#tabla-productos tbody tr').forEach((tr) => {
    tr.classList.toggle('agotado', idsAgotados.has(tr.dataset.id));
  });
};
$('btn-marcar-agotados').addEventListener('click', marcarAgotados);


// Ejercicio 15
$('btn-insignias').addEventListener('click', () => {
  productosEnOferta(inventario).forEach((p) => ponerInsignia(p.id, true));
});


// Ejercicio 16
$('btn-eliminar').addEventListener('click', () => {
  const id = $('id-eliminar').value;
  const prod = obtenerProductoPorId(inventario, id);
  if (!prod) {
    mostrarMensaje(`No existe ningún producto con id ${id}`, false);
    return;
  }
  inventario = eliminarProducto(inventario, id);
  filaDe(id)?.remove();
  mostrarMensaje(`Retirado: ${prod.nombre}`, true);
});


// Ejercicio 17
const gestionarStock = (fnServicio) => {
  const id = $('id-stock').value;
  const unidades = Number($('unidades-stock').value);
  const prod = obtenerProductoPorId(inventario, id);

  if (!prod) {
    mostrarMensaje(`No existe ningún producto con id ${id}`, false);
    return;
  }

  const nuevoInventario = fnServicio(inventario, id, unidades);
  if (nuevoInventario === inventario) {
    mostrarMensaje(
      `No se pueden operar ${unidades} uds. de ${prod.nombre} (stock: ${prod.stock})`,
      false
    );
    return;
  }

  inventario = nuevoInventario;
  const actualizado = obtenerProductoPorId(inventario, id);
  const fila = filaDe(id);
  if (fila) {
    fila.querySelector('.celda-stock').textContent = actualizado.stock;
  }
  marcarAgotados();
  mostrarMensaje(`${actualizado.nombre}: ahora hay ${actualizado.stock} uds.`, true);
};

$('btn-vender').addEventListener('click', () => gestionarStock(venderProducto));
$('btn-reponer').addEventListener('click', () => gestionarStock(reponerStock));


// Ejercicio 18
rellenarSelect($('descuento-categoria'), CATEGORIAS);
$('btn-descuento').addEventListener('click', () => {
  const categoria = $('descuento-categoria').value;
  const porcentaje = Number($('descuento-porcentaje').value);

  const nuevoInventario = aplicarDescuento(inventario, categoria, porcentaje);
  if (nuevoInventario === inventario) {
    mostrarMensaje('El porcentaje debe estar entre 1 y 100', false);
    return;
  }

  inventario = nuevoInventario;
  filtrarPorCategoria(inventario, categoria).forEach((p) => {
    const fila = filaDe(p.id);
    if (fila) {
      const celdaPrecio = fila.querySelector('.celda-precio');
      celdaPrecio.textContent = formatearPrecio(p.precio);
      celdaPrecio.classList.add('rebajado');
    }
  });
  mostrarMensaje(`Descuento del ${porcentaje} % aplicado en ${categoria}`, true);
});


// Ejercicio 19
$('btn-oferta').addEventListener('click', () => {
  const id = $('id-oferta').value;
  const prod = obtenerProductoPorId(inventario, id);
  if (!prod) {
    mostrarMensaje(`No existe ningún producto con id ${id}`, false);
    return;
  }
  inventario = cambiarOferta(inventario, id);
  const actualizado = obtenerProductoPorId(inventario, id);
  ponerInsignia(id, actualizado.enOferta);
  mostrarMensaje(
    actualizado.enOferta
      ? `${actualizado.nombre} está en oferta`
      : `${actualizado.nombre} ya no está en oferta`,
    true
  );
});


// Ejercicio 20
$('btn-ordenar-tabla').addEventListener('click', () => {
  const campo = $('orden-campo').value;
  const descendente = $('orden-descendente').checked;
  const ordenados = ordenarProductos(inventario, campo, descendente);
  const tbody = document.querySelector('#tabla-productos tbody');

  ordenados.forEach((p) => {
    const fila = filaDe(p.id);
    if (fila) tbody.append(fila);
  });
});


// Ejercicio 21
$('btn-destacar').addEventListener('click', () => {
  document.querySelectorAll('#tabla-productos tbody tr').forEach((tr) => {
    tr.style.backgroundColor = '';
    tr.style.fontWeight = '';
  });

  const caro = productoMasCaro(inventario);
  if (!caro) {
    mostrarMensaje('No hay productos en la tabla', false);
    return;
  }

  const fila = filaDe(caro.id);
  if (fila) {
    fila.style.backgroundColor = '#fff3c4';
    fila.style.fontWeight = 'bold';
  }
  mostrarMensaje(`El más caro es ${caro.nombre} · ${formatearPrecio(caro.precio)}`, true);
});


// Ejercicio 22
$('btn-restaurar').addEventListener('click', () => {
  inventario = productos;
  pintarTabla(inventario);
  mostrarMensaje('Tabla restaurada con los productos originales', true);
});