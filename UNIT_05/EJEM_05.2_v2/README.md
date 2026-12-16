# EJEM_05.2_v2 · Peticiones a una API REST con fetch (versión 2, sin servidor propio)

Ejemplos del tema `UT_05.2_Comunicación_asíncrona_II_v2.docx`. Usan la API pública de pruebas
**JSONPlaceholder** (`https://jsonplaceholder.typicode.com`), por lo que **no hace falta arrancar ningún servidor**,
pero sí tener conexión a internet.

## Cómo ejecutarlos

- **Consola (`.js`)**: Node.js 22 o superior. Desde esta carpeta: `node 01_primer_get.js`
  (el archivo `package.json` con `"type": "module"` permite usar `import`/`export` y `await` al nivel superior).
- **Páginas (`.html`)**: abrir con doble clic en el navegador. Cada página lleva su código dentro (`<script type="module">`).

## Contenido

| Archivo | Qué practica |
|---|---|
| `01_primer_get.js` | `fetch`, objeto `Response`, `json()` |
| `02_lista_y_filtros.js` | Listas (arrays), parámetros en la URL, `URLSearchParams` |
| `03_codigos_y_errores.js` | `respuesta.ok`, código 404, fallo de red, `try/catch/finally` |
| `04_enviar_con_post.js` | `POST` con cuerpo JSON |
| `05_modificar_y_borrar.js` | `PUT`, `PATCH`, `DELETE` |
| `06_cliente.js` | Módulo ES6 con `pedirJSON` y `enviarJSON` (no se ejecuta solo) |
| `07_usar_cliente.js` | Importar y usar el módulo anterior |
| `08_varias_peticiones.js` | `Promise.all` |
| `09_lista_posts.html` | Mostrar datos en la página: cargando, error y datos |
| `10_tareas.html` | Mini aplicación: `GET`, `POST`, `PATCH`, `DELETE` |

## Importante

- JSONPlaceholder **no guarda los cambios**: responde como si se hubieran hecho, pero al volver a pedir los datos todo sigue igual.
- Es una API pública y compartida: no enviar datos personales.
- Los ejemplos anteriores (`EJEM_05.2`, `EJEM_05.2_sencillo`) necesitan el servidor de pruebas de Node y no se han modificado.
