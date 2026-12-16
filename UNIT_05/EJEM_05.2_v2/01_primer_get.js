// Ejemplo 05.2 v2 · 01 — Mi primera petición GET con fetch
// Ejecuta:  node 01_primer_get.js   (necesita conexión a internet)

const API = 'https://jsonplaceholder.typicode.com';

console.log('--- 1. fetch devuelve una promesa que se cumple con un objeto Response');
const respuesta = await fetch(`${API}/posts/1`);
console.log('Código de estado (status):', respuesta.status);
console.log('¿Ha ido bien? (ok):       ', respuesta.ok);
console.log('Tipo de contenido:        ', respuesta.headers.get('Content-Type'));

console.log('--- 2. El cuerpo se convierte en un objeto con json() (otra promesa)');
const publicacion = await respuesta.json();
console.log('Propiedades:', Object.keys(publicacion));
console.log('Título:     ', publicacion.title);
console.log('Autor (id): ', publicacion.userId);

console.log('--- 3. Otro recurso: un usuario');
const respuestaUsuario = await fetch(`${API}/users/1`);
const usuario = await respuestaUsuario.json();
console.log(`${usuario.name} (${usuario.email}) vive en ${usuario.address.city}`);
