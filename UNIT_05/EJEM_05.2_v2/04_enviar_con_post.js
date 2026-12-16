// Ejemplo 05.2 v2 · 04 — Crear datos con POST
// Ejecuta:  node 04_enviar_con_post.js   (necesita conexión a internet)

const API = 'https://jsonplaceholder.typicode.com';

const nuevaPublicacion = {
  title: 'Mi primera publicación',
  body: 'Escrita desde JavaScript con fetch',
  userId: 1,
};

console.log('--- 1. POST: enviamos un objeto convertido a texto JSON');
const respuesta = await fetch(`${API}/posts`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(nuevaPublicacion),
});
console.log('status:', respuesta.status, '(201 = Created)');

console.log('--- 2. El servidor devuelve lo creado, ya con su id');
const creada = await respuesta.json();
console.log(creada);

console.log('--- 3. ¿Se ha guardado de verdad?');
const comprobacion = await fetch(`${API}/posts/${creada.id}`);
console.log(`GET /posts/${creada.id} →`, comprobacion.status);
console.log('Esta API es de pruebas: responde como si guardara, pero no guarda nada.');
