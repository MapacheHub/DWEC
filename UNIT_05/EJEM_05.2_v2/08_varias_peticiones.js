// Ejemplo 05.2 v2 · 08 — Varias peticiones a la vez con Promise.all
// Ejecuta:  node 08_varias_peticiones.js   (necesita conexión a internet)

import { API, pedirJSON } from './06_cliente.js';

console.log('--- 1. Una detrás de otra: cada await espera a que termine la anterior');
const usuarioSeguido = await pedirJSON(`${API}/users/1`);
const publicacionesSeguidas = await pedirJSON(`${API}/posts?userId=1`);
console.log(`${usuarioSeguido.name}: ${publicacionesSeguidas.length} publicaciones`);

console.log('--- 2. Todas a la vez con Promise.all: se lanzan juntas y se espera a la más lenta');
const [usuario, publicaciones, tareas] = await Promise.all([
  pedirJSON(`${API}/users/1`),
  pedirJSON(`${API}/posts?userId=1`),
  pedirJSON(`${API}/todos?userId=1`),
]);
console.log(`${usuario.name} tiene ${publicaciones.length} publicaciones y ${tareas.length} tareas.`);

console.log('--- 3. Si una falla, Promise.all falla entero');
try {
  await Promise.all([pedirJSON(`${API}/users/1`), pedirJSON(`${API}/posts/9999`)]);
} catch (error) {
  console.log('Fallo:', error.message);
}
