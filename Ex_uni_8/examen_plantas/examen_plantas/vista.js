// vista.js — PARTE B: lo programas tú.
// La vista SOLO pinta: recibe datos y los coloca en la página.
// No guarda datos, no modifica el array de plantas y no llama a las funciones que cambian la lista.
// Puedes usar innerHTML con plantillas literales (`...${dato}...`) o createElement.

import { necesitaRiego } from "./servicio-huerto";


export function pintarTabla(lista, cuerpoTabla) {

  let filas = '';

  if (lista.length === 0) {
    filas = '<tr><td colspan="6">No hay plantas</td></tr>';
  }

  for (const p of lista) {
    let enFlor = 'No';
    if (p.enFlor) {
      enFlor = 'Si';
    }
    let estado = 'Bien';
    if (necesitaRiego(p)) {
      estado = 'Sedienta';
    }
    let claseFila = '';
    if (p.necesitaRiego(p)) {
      claseFila = 'sedienta';
    }
    filas += `<tr class="${claseFila}">
      <td>${p.nombre}</td>
      <td>${p.tipo}</td>
      <td>${p.diasSinRegar + " días"}</td>
      <td>${p.frecuenciaRiego + " días"}</td>
      <td>${enFlor}</td>
      <td class="${estado}"</td>
      <td>
        <button data-accion="regar" data-id="${p.id}">Regar</button>
        <button data-accion="arrancar" data-id="${p.id}">Arrancar</button>
      </td>
    </tr>`;
  }

  cuerpoTabla.innerHTML = filas;
}


export function pintarResumen(mostradas, total, sedientas, elemento) {

  elemento.textContent = 'Mostrando ' + mostradas + ' de ' + total + ' Plantas · Necesitan riego: ' + sedientas;

}


export function pintarPorTipo(conteo, elemento) {
  if (conteo == ""){
    elemento.textContent = " sin plantas";
  }
  elemento.textContent = forEach(conteo + " · ")
}
