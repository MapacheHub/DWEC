// vista.js
// =====================================================================
// FUNCIONES DE LA VISTA
// Solo saben pintar en la página: no calculan nada sobre los productos
// (eso lo hace el servicio) y ninguna usa la variable inventario.
//
// Las firmas ya están escritas. Programa cada función cuando la necesites
// en main.js. Puedes añadir más si lo ves útil.
// =====================================================================

/**
 * Da formato de euros a un número: 4435.73 → "4435,73 €".
 * (Se entrega hecha: toLocaleString con estilo 'currency' pone la coma
 * decimal, dos decimales y el símbolo del euro.)
 * @param {number} numero
 * @returns {string}
 */
export const formatearPrecio = (numero) =>
  numero.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

/**
 * Crea un elemento con un texto dentro, sin insertarlo en la página.
 * @param {string} etiqueta  'li', 'td', 'option', 'span'…
 * @param {string|number} texto
 * @returns {HTMLElement}
 */
export const crearElemento = (etiqueta, texto) => {
  // Ejercicio 4 o 5
  const el = document.createElement(etiqueta);
  el.textContent = texto;
  return el;
};

/**
 * Sustituye el contenido de una lista (<ul> u <ol>) por un <li> por cada texto.
 * Si no hay textos, muestra un único <li> con el mensaje de vacío.
 * @param {HTMLElement} lista
 * @param {string[]} textos
 * @param {string} [mensajeVacio='Sin resultados']
 */
export const mostrarLista = (lista, textos, mensajeVacio = 'Sin resultados') => {
  // Ejercicio 4 o 5
  lista.replaceChildren();
  if (textos.length === 0) {
    lista.append(crearElemento('li', mensajeVacio));
    return;
  }
  textos.forEach((texto) => lista.append(crearElemento('li', texto)));
};

/**
 * Rellena un <dl> con parejas [término, definición]: un <dt> y un <dd> por pareja.
 * @param {HTMLElement} dl
 * @param {Array<[string, string]>} pares
 */
export const mostrarPares = (dl, pares) => {
  // Ejercicio 7
  dl.replaceChildren();
  pares.forEach(([termino, definicion]) => {
    dl.append(crearElemento('dt', termino), crearElemento('dd', definicion));
  });
};

/**
 * Rellena el <tbody> de una tabla de dos columnas con parejas [clave, valor].
 * @param {HTMLTableSectionElement} cuerpo
 * @param {Array<[string, string|number]>} pares
 */
export const mostrarTablaPares = (cuerpo, pares) => {
  // Ejercicio 11
  cuerpo.replaceChildren();
  pares.forEach(([clave, valor]) => {
    const fila = cuerpo.insertRow();
    fila.insertCell().textContent = clave;
    fila.insertCell().textContent = valor;
  });
};

/**
 * Añade a un <select> una <option> por cada valor (texto y value iguales).
 * @param {HTMLSelectElement} select
 * @param {string[]} valores
 */
export const rellenarSelect = (select, valores) => {
  // Ejercicio 9
  valores.forEach((valor) => {
    const opcion = crearElemento('option', valor);
    opcion.value = valor;
    select.append(opcion);
  });
};

/**
 * Marca un elemento como correcto (clase .valido) o como error (clase .invalido).
 * @param {HTMLElement} elemento
 * @param {boolean} esCorrecto
 */
export const marcarResultado = (elemento, esCorrecto) => {
  // Ejercicio 12
  elemento.classList.toggle('valido', esCorrecto);
  elemento.classList.toggle('invalido', !esCorrecto);
};

// =====================================================================
// TABLA DEL ALMACÉN (parte 2)
// =====================================================================

/**
 * Crea la fila <tr> de un producto, con:
 *   - el atributo data-id="<id del producto>"
 *   - cinco <td>: id, nombre, categoría, precio con formato y stock
 *   - las clases celda-nombre, celda-precio y celda-stock en sus celdas
 * @param {Object} producto
 * @returns {HTMLTableRowElement}
 */
export const crearFila = (producto) => {
  // Ejercicio 13
  const tr = document.createElement('tr');
  tr.dataset.id = producto.id;

  const tdId = crearElemento('td', producto.id);
  const tdNombre = crearElemento('td', producto.nombre);
  tdNombre.classList.add('celda-nombre');

  const tdCategoria = crearElemento('td', producto.categoria);

  const tdPrecio = crearElemento('td', formatearPrecio(producto.precio));
  tdPrecio.classList.add('celda-precio');

  const tdStock = crearElemento('td', producto.stock);
  tdStock.classList.add('celda-stock');

  tr.append(tdId, tdNombre, tdCategoria, tdPrecio, tdStock);
  return tr;
};

/**
 * Sustituye todas las filas del <tbody> de #tabla-productos por las de los productos recibidos.
 * @param {Object[]} productos
 */
export const pintarTabla = (productos) => {
  // Ejercicio 13
  const tbody = document.querySelector('#tabla-productos tbody');
  tbody.replaceChildren();
  productos.forEach((p) => tbody.append(crearFila(p)));
};

/**
 * Devuelve la fila de un producto o null si no está en la tabla.
 * Pista: selector de atributo  tr[data-id="3"]
 * @param {number|string} id
 * @returns {HTMLTableRowElement|null}
 */
export const filaDe = (id) => {
  // Ejercicio 16
  document.querySelector(`#tabla-productos tr[data-id="${id}"]`);
};

/**
 * Pone o quita la insignia <span class="insignia">Oferta</span>
 * en la celda del nombre de un producto. Nunca debe quedar duplicada.
 * @param {number|string} id
 * @param {boolean} enOferta
 */
export const ponerInsignia = (id, enOferta) => {
  // Ejercicios 15 y 19
  const fila = filaDe(id);
  if (!fila) return;
  const celdaNombre = fila.querySelector('.celda-nombre');
  const existente = celdaNombre.querySelector('.insignia');

  if (enOferta && !existente) {
    const span = crearElemento('span', 'Oferta');
    span.classList.add('insignia');
    celdaNombre.append(' ', span);
  } else if (!enOferta && existente) {
    existente.remove();
  }
};

/**
 * Escribe un mensaje en #mensaje-tabla y lo marca como correcto o como error.
 * @param {string} texto
 * @param {boolean} [esCorrecto=true]
 */
export const mostrarMensaje = (texto, esCorrecto = true) => {
  // Ejercicio 16
  const p = document.getElementById('mensaje-tabla');
  p.textContent = texto;
  marcarResultado(p, esCorrecto);
};
