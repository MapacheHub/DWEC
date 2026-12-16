// Ejemplo 05.2 v2 · 03 — Códigos de estado y errores
// Ejecuta:  node 03_codigos_y_errores.js   (necesita conexión a internet)

const API = 'https://jsonplaceholder.typicode.com';

console.log('--- 1. Un recurso que no existe NO provoca una excepción');
const respuesta = await fetch(`${API}/posts/9999`);
console.log('status:', respuesta.status);
console.log('ok:    ', respuesta.ok);

console.log('--- 2. Hay que comprobar response.ok nosotros');
const leerPublicacion = async (id) => {
  try {
    const respuesta = await fetch(`${API}/posts/${id}`);
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió con el código ${respuesta.status}`);
    }
    const publicacion = await respuesta.json();
    console.log(`Publicación ${id}:`, publicacion.title);
  } catch (error) {
    console.log(`No se pudo leer la publicación ${id}:`, error.message);
  } finally {
    console.log('  (petición terminada)');
  }
};
await leerPublicacion(2);
await leerPublicacion(9999);

console.log('--- 3. Si no hay red (o la dirección no existe), fetch SÍ lanza una excepción');
try {
  await fetch('https://servidor-que-no-existe.invalid/posts');
} catch (error) {
  console.log('Tipo de error:', error.name);
  console.log('Mensaje:      ', error.message);
}
