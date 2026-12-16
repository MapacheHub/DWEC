// Ejemplo 05.2 v2 · 07 — Usar el módulo anterior: peticiones en una línea
// Ejecuta:  node 07_usar_cliente.js   (necesita conexión a internet)

import { API, pedirJSON, enviarJSON } from './06_cliente.js';

console.log('--- 1. Leer');
const usuario = await pedirJSON(`${API}/users/2`);
console.log('Usuario 2:', usuario.name);

console.log('--- 2. Crear');
const tarea = await enviarJSON(`${API}/todos`, 'POST', { title: 'Estudiar fetch', completed: false, userId: 1 });
console.log('Tarea creada con id', tarea.id);

console.log('--- 3. Modificar');
const modificada = await enviarJSON(`${API}/todos/1`, 'PATCH', { completed: true });
console.log('¿Completada?', modificada.completed);

console.log('--- 4. Los errores llegan a nuestro catch');
for (const url of [`${API}/posts/9999`, 'https://servidor-que-no-existe.invalid/posts']) {
  try {
    await pedirJSON(url);
  } catch (error) {
    console.log('Fallo:', error.message);
  }
}
