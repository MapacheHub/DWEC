/**
 * Descripción breve de lo que hace.
 *@param{Object[]} productos
 *@param{number|string} id
 *@returns {Object[]} Qué devuelve
 */


/**
 * Compara si el id de un producto coincide con un id dado (sea número o string).
 * @param {Object} producto
 * @param {number|string} id
 * @returns {boolean}
 */
const coincideId = (producto, id) => String(producto.id) === String(id);


/**
 * Genera el siguiente ID disponible basándose en el mayor ID actual.
 * @param {Object[]} productos
 * @returns {number}
 */
const generarSiguienteId = (productos) =>
  productos.reduce((max, p) => (p.id > max ? p.id : max), 0) + 1;


/**
 * Redondea un número a 2 decimales.
 * @param {number} valor
 * @returns {number}
 */
const redondearDosDecimales = (valor) => Math.round(valor * 100) / 100;





/**
 * Añade un nuevo producto al catálogo asignándole un ID automático si no trae uno.
 * @param {Object[]} productos
 * @param {Object} nuevoProducto
 * @returns {Object[]} Nuevo array con el producto añadido al final.
 */
export const agregarProducto = (productos, nuevoProducto) => {
  const id = nuevoProducto.id ? Number(nuevoProducto.id) : generarSiguienteId(productos);
  const productoNormalizado = {
    enOferta: false,
    ...nuevoProducto,
    id,
    precio: Number(nuevoProducto.precio),
    stock: Number(nuevoProducto.stock),
  };
  return [...productos, productoNormalizado];
};


/**
 * Modifica los datos de un producto existente identificado por su ID.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios - Propiedades a actualizar.
 * @returns {Object[]} Nuevo array con el producto actualizado (o sin cambios si no existe el ID).
 */
export const actualizarProducto = (productos, id, cambios) =>
  productos.map((producto) =>
    coincideId(producto, id)
      ? { ...producto, ...cambios, id: producto.id }
      : producto
  );


/**
 * Elimina un producto del catálogo por su ID.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Nuevo array sin el producto eliminado.
 */
export const eliminarProducto = (productos, id) =>
  productos.filter((producto) => !coincideId(producto, id));


/**
 * Suma unidades al stock de un producto (ignora cantidades <= 0).
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad
 * @returns {Object[]} Nuevo array con el stock actualizado.
 */
export const reponerStock = (productos, id, cantidad) => {
  if (cantidad <= 0) return [...productos];
  return productos.map((producto) =>
    coincideId(producto, id)
      ? { ...producto, stock: producto.stock + cantidad }
      : producto
  );
};


/**
 * Resta unidades del stock de un producto tras una venta.
 * DECISIÓN DE DISEÑO: Si se intentan vender más unidades de las que hay en stock
 * (o cantidad <= 0), la operación no se realiza y se devuelve una copia sin cambios
 * para evitar stock negativo o ventas inválidas.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad
 * @returns {Object[]} Nuevo array con el stock descontado o sin cambios si no hay suficiente stock.
 */
export const venderProducto = (productos, id, cantidad) => {
  if (cantidad <= 0) return [...productos];
  return productos.map((producto) => {
    if (!coincideId(producto, id)) return producto;
    if (producto.stock < cantidad) return producto;
    return { ...producto, stock: producto.stock - cantidad };
  });
};


/**
 * Activa o desactiva el estado `enOferta` de un producto (invierte su valor actual o fija uno).
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {boolean} [enOferta] - Opcional; si se omite, invierte el estado actual.
 * @returns {Object[]} Nuevo array con el estado de oferta actualizado.
 */
export const alternarOferta = (productos, id, enOferta) =>
  productos.map((producto) => {
    if (!coincideId(producto, id)) return producto;
    const nuevoEstado = typeof enOferta === 'boolean' ? enOferta : !producto.enOferta;
    return { ...producto, enOferta: nuevoEstado };
  });


/**
 * Aplica un descuento porcentual (ej. 10 para 10%) a todos los productos de una categoría
 * y los marca en oferta.
 * DECISIÓN DE DISEÑO: Los precios resultantes se redondean a 2 decimales.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number} porcentaje - Valor entre 0 y 100.
 * @returns {Object[]} Nuevo array con los precios rebajados.
 */
export const aplicarDescuentoCategoria = (productos, categoria, porcentaje) => {
  if (porcentaje <= 0 || porcentaje >= 100) return [...productos];
  const factor = 1 - porcentaje / 100;
  return productos.map((producto) =>
    producto.categoria === categoria
      ? {
          ...producto,
          precio: redondearDosDecimales(producto.precio * factor),
          enOferta: true,
        }
      : producto
  );
};





/**
 * Busca un producto concreto por su ID (acepta número o string).
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object|null} El producto encontrado o `null` si no existe.
 */
export const obtenerProductoPorId = (productos, id) =>
  productos.find((producto) => coincideId(producto, id)) ?? null;

/**
 * Filtra productos cuyo nombre contiene el texto buscado (sin distinguir mayúsculas/minúsculas).
 * DECISIÓN DE DISEÑO: Si el texto está vacío o solo tiene espacios, devuelve una copia de todos los productos.
 * @param {Object[]} productos
 * @param {string} [texto='']
 * @returns {Object[]} Nuevo array con los productos coincidentes.
 */
export const buscarProductosPorNombre = (productos, texto = '') => {
  const termino = texto.trim().toLowerCase();
  if (!termino) return [...productos];
  return productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(termino)
  );
};

/**
 * Filtra los productos pertenecientes a una categoría.
 * DECISIÓN DE DISEÑO: Para indicar "todas las categorías" se pasa `'Todas'` (valor por defecto) o cadena vacía `''`.
 * @param {Object[]} productos
 * @param {string} [categoria='Todas']
 * @returns {Object[]} Nuevo array con los productos de esa categoría.
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') => {
  if (!categoria || categoria === 'Todas') return [...productos];
  return productos.filter((producto) => producto.categoria === categoria);
};

/**
 * Devuelve los productos que están en oferta (`enOferta === true`).
 * @param {Object[]} productos
 * @returns {Object[]} Nuevo array con los productos en oferta.
 */
export const obtenerProductosEnOferta = (productos) =>
  productos.filter((producto) => producto.enOferta);

/**
 * Devuelve los productos agotados (`stock === 0`).
 * @param {Object[]} productos
 * @returns {Object[]} Nuevo array con los productos sin stock.
 */
export const obtenerProductosAgotados = (productos) =>
  productos.filter((producto) => producto.stock === 0);





/**
 * Devuelve una copia ordenada del array de productos según el campo y dirección indicados.
 * @param {Object[]} productos
 * @param {'nombre'|'precio'|'stock'} [campo='nombre']
 * @param {'asc'|'desc'} [orden='asc']
 * @returns {Object[]} Nuevo array ordenado.
 */
export const ordenarProductos = (productos, campo = 'nombre', orden = 'asc') => {
  const factor = orden === 'desc' ? -1 : 1;
  return [...productos].sort((a, b) => {
    if (campo === 'nombre') {
      return a.nombre.localeCompare(b.nombre, 'es') * factor;
    }
    if (campo === 'precio' || campo === 'stock') {
      return (a[campo] - b[campo]) * factor;
    }
    return 0;
  });
};





/**
 * Cuenta cuántos productos distintos hay en cada categoría.
 * @param {Object[]} productos
 * @returns {Object} Objeto con cada categoría como clave y el recuento como valor.
 */
export const contarPorCategoria = (productos) => {
  const base = CATEGORIAS.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {});
  return productos.reduce(
    (acc, producto) => ({
      ...acc,
      [producto.categoria]: (acc[producto.categoria] ?? 0) + 1,
    }),
    base
  );
};

/**
 * Calcula el valor económico total del inventario en el almacén (precio * stock).
 * @param {Object[]} productos
 * @returns {number} Valor total redondeado a 2 decimales.
 */
export const calcularValorAlmacen = (productos) => {
  const total = productos.reduce(
    (suma, producto) => suma + producto.precio * producto.stock,
    0
  );
  return redondearDosDecimales(total);
};

/**
 * Obtiene el producto con el precio más alto del catálogo.
 * @param {Object[]} productos
 * @returns {Object|null} El producto más caro o `null` si la lista está vacía.
 */
export const obtenerProductoMasCaro = (productos) => {
  if (productos.length === 0) return null;
  return productos.reduce((masCaro, actual) =>
    actual.precio > masCaro.precio ? actual : masCaro
  );
};

/**
 * Genera un objeto con las métricas globales de la tienda.
 * @param {Object[]} productos
 * @returns {Object} Resumen con totalProductos, totalUnidades, valorAlmacen, enOferta, agotados y porCategoria.
 */
export const obtenerResumenTienda = (productos) => ({
  totalProductos: productos.length,
  totalUnidades: productos.reduce((acc, p) => acc + p.stock, 0),
  valorAlmacen: calcularValorAlmacen(productos),
  enOferta: obtenerProductosEnOferta(productos).length,
  agotados: obtenerProductosAgotados(productos).length,
  porCategoria: contarPorCategoria(productos),
});