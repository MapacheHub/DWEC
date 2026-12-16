// Ejemplo 05.2 v2 · 05 — Modificar (PUT, PATCH) y borrar (DELETE)
// Ejecuta:  node 05_modificar_y_borrar.js   (necesita conexión a internet)

const API = 'https://jsonplaceholder.typicode.com';
const cabeceras = { 'Content-Type': 'application/json' };

console.log('--- 1. PUT: reemplaza el recurso entero (hay que enviar todos los campos)');
let respuesta = await fetch(`${API}/posts/1`, {
  method: 'PUT',
  headers: cabeceras,
  body: JSON.stringify({ userId: 1, id: 1, title: 'Título nuevo', body: 'Cuerpo nuevo' }),
});
console.log('status:', respuesta.status);
console.log('Resultado:', await respuesta.json());

console.log('--- 2. PATCH: cambia solo los campos que enviamos');
respuesta = await fetch(`${API}/posts/1`, {
  method: 'PATCH',
  headers: cabeceras,
  body: JSON.stringify({ title: 'Solo cambio el título' }),
});
const modificada = await respuesta.json();
console.log('status:', respuesta.status);
console.log('Título:', modificada.title);
console.log('Campos:', Object.keys(modificada));

console.log('--- 3. DELETE: borra el recurso (no hace falta cuerpo)');
respuesta = await fetch(`${API}/posts/1`, { method: 'DELETE' });
console.log('status:', respuesta.status);
console.log('Resultado:', await respuesta.json());
