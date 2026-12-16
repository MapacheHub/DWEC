// Ejemplo 05.2 v2 · 02 — Pedir listas y filtrar con parámetros en la URL
// Ejecuta:  node 02_lista_y_filtros.js   (necesita conexión a internet)

const API = 'https://jsonplaceholder.typicode.com';

console.log('--- 1. Una lista completa llega como un array');
const respuesta = await fetch(`${API}/users`);
const usuarios = await respuesta.json();
console.log('Número de usuarios:', usuarios.length);
console.log('Primer usuario:    ', usuarios[0].name);

console.log('--- 2. Filtrar con parámetros: /posts?userId=1');
const parametros = new URLSearchParams({ userId: 1 });
console.log('Parámetros:', parametros.toString());
const publicaciones = await (await fetch(`${API}/posts?${parametros}`)).json();
console.log(`El usuario 1 tiene ${publicaciones.length} publicaciones:`);
for (const publicacion of publicaciones) {
  console.log(`  ${String(publicacion.id).padStart(2)}. ${publicacion.title}`);
}

console.log('--- 3. Varios parámetros: tareas del usuario 1, solo las 5 primeras');
const consulta = new URLSearchParams({ userId: 1, _limit: 5 });
const tareas = await (await fetch(`${API}/todos?${consulta}`)).json();
for (const tarea of tareas) {
  console.log(`  [${tarea.completed ? 'x' : ' '}] ${tarea.title}`);
}
