// main.js — TU PÁGINA (Parte C)
// Cada evento sigue tres pasos: 1) leer la página, 2) llamar al servicio, 3) pintar con la vista.

import { plantas } from './plantas.js';
import {
  agregarPlanta,
  eliminarPlanta,
  regarPlanta,
  obtenerPlantaPorId,
  buscarPlantas,
  filtrarPorTipo,
  plantasSedientas,
  ordenarPlantas,
  contarSedientas,
  contarPorTipo
} from './servicio-huerto.js';
import * as vista from './vista.js';

// --- Elementos de la página ---
const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const contador = document.querySelector('#contador');
const campoTipo = document.querySelector('#tipo');
const campoFrecuencia = document.querySelector('#frecuencia');
const campoEnFlor = document.querySelector('#enflor');
const buscador = document.querySelector('#buscador');
const filtroTipo = document.querySelector('#filtro-tipo');
const soloSedientas = document.querySelector('#solo-sedientas');
const orden = document.querySelector('#orden');
const resumen = document.querySelector('#resumen');
const porTipo = document.querySelector('#por-tipo');
const mensaje = document.querySelector('#mensaje');
const cuerpoTabla = document.querySelector('#tabla-plantas');

// --- Estado de la aplicación: el array vive aquí, no en el servicio ---
let huerto = plantas;

// Aplica búsqueda, filtros y orden, y vuelve a pintar la tabla
function actualizarVista() {
  let lista = huerto;
  // TODO C1: busca por el texto de buscador
  vista.buscarPlantas(huerto, buscador.value)
  // TODO C2: filtra por el tipo elegido en filtroTipo
  vista.filtrarPorTipo(huerto, filtroTipo.value)
  // TODO C4: si soloSedientas está marcada, deja solo las que necesitan riego
  vista.plantasSedientas(huerto)
  // TODO C3: ordena por el campo elegido en orden
  vista.ordenarPlantas(huerto, orden)

  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(lista.length, huerto.length, contarSedientas(huerto), resumen);
  vista.pintarPorTipo(contarPorTipo(lista), porTipo);
}

// --- Arranque ---
actualizarVista();

// --- C1 · Buscar mientras se escribe ---
buscador.addEventListener('input', actualizarVista)
// TODO

// --- C2 · Filtrar por tipo ---
filtroTipo.addEventListener('change', actualizarVista)
// TODO

// --- C3 · Ordenar ---
orden.addEventListener('change', actualizarVista)
// TODO

// --- C4 · Solo las plantas que necesitan riego ---
soloSedientas.addEventListener('checked', actualizarVista)
// TODO

// --- C5 · Regar y arrancar (delegación en la tabla) ---
cuerpoTabla.addEventListener('click', (evento) => {
  const accion = evento.target.getAttribute('data-accion');
  if (!accion) return;

  const id = evento.target.getAttribute('data-id');

  if (accion === 'Arrancar') {
    huerto = eliminarPlanta(huerto, id);
  } else if (accion === 'Regar') {
    huerto = regarPlanta(huerto, id);
  }

  actualizarVista();
});
// TODO

// --- C6 · Plantar una planta nueva ---
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const planta = {
    nombre: campoNombre.value.trim(),
    tipo: campoTipo.value,
    diasSinRegar: Number(contador.value),
    frecuenciaRiego: Number(campoFrecuencia.value),
    enFlor: campoEnFlor.checked
  };
  {
    huerto = agregarPlanta(huerto, planta);
    formulario.reset();
    actualizarVista();
  }
});
// TODO

// { id: 1, nombre: 'Tomate cherry', tipo: 'hortaliza', diasSinRegar: 1, frecuenciaRiego: 2, enFlor: true }