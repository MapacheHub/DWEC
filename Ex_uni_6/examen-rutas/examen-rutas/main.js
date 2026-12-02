// main.js
// Prueba aquí tus funciones, de una en una, con console.log.
// Ejecutar: node main.js

import { rutas } from './rutas.js';
import { actualizarRuta, agregarRuta, alternarRealizada, buscarRutas, calcularVelocidades, contarPorDificultad, eliminarRuta, filtrarPorDificultad, filtrarPorDistancia, kilometrosRealizados, obtenerProvincias, obtenerRutaPorId, ordenarRutas, resumenRutas, rutaMasLarga } from './servicio-rutas.js';

// Espero: la ruta «Río Borosa»
console.log("1. " + obtenerRutaPorId(rutas, 9));

console.log("2. " + agregarRuta(rutas, 'Ruta de Villa', 'Asturia', 'Fácil', 15, 215, 2.5, true, false));
// Añade la ruta pero soy incapaz de sacarlo por linea de comandos

console.log("3. " + eliminarRuta(rutas, 9));

const NuevosDatos = {
   nombre: 'Hoces del Duratón', 
   provincia: 'Segovia', 
   dificultad: 'Fácil', 
   distanciaKm: 10, 
   desnivel: 150, 
   horas: 3, 
   circular: true, 
   realizada: false 
};

console.log("4. " + actualizarRuta(rutas, 10, NuevosDatos));

console.log("5. " + alternarRealizada(rutas, 11));

console.log("6. " + buscarRutas(rutas, "Villa"));

filtrarPorDificultad(rutas, "facil");

filtrarPorDistancia(rutas, 3, 11);

ordenarRutas(rutas, "nombre", "ascendentemente");

// obtenerProvincias();

contarPorDificultad(rutas);

kilometrosRealizados(rutas);

rutaMasLarga(rutas);

// calcularVelocidades();

resumenRutas(rutas);

