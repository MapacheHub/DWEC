// 1. Crear (CREATE)### Añadir al Final
// **Tarea:** Crea un **nuevo *array*** llamado `tareasConNueva` que incluya todas las tareas originales más una nueva tarea al final:
// 
// { id: 5, descripcion: "Investigar nueva librería JS", completada: false }
// 
// **Método a usar:** El operador *spread* (`...`) combinado con un literal de *array*.

const tareasConNueva = [
    ...tareas,
    { id: 5, descripcion: "Investigar nueva librería JS", completada: false }
];


// 2. Leer (READ)
// Ejercicio 2.1 ### Leer Tareas Pendientes
// **Tarea:** Crea un **nuevo *array*** llamado `pendientes` que contenga **solo** las tareas cuya propiedad `completada` sea `false`.
// **Método a usar:** `.filter()`

const pendientes = tareas.filter(tarea => !tarea.completada);


// Ejercicio 2.2 ### Leer una Tarea Específica
// **Tarea:** Encuentra el objeto de la tarea con `id: 3` y almacénala en la variable `tareaEspecifica`.
// **Método a usar:** `.find()`

const tareaEspecifica = tareas.find(tarea => tarea.id === 3);


// 3. Actualizar (UPDATE) ### Marcar como Completada
// **Tarea:** Crea un **nuevo *array*** llamado `tareasActualizadas` en el que la tarea con `id: 4` (`"Responder correos urgentes"`) se modifique para que `completada` sea `true`.
// **Método a usar:** `.map()`
// **Concepto Clave:** Al usar `.map()`, si la condición **no se cumple**, se devuelve la tarea original. Si la condición **se cumple**, se devuelve un **nuevo objeto** tarea (usando *spread* para copiar propiedades y luego sobrescribir `completada`).

const tareasActualizadas = tareas.map(tarea =>
    tarea.id === 4 ? { ...tarea, completada: true } : tarea
);


// 4. Eliminar (DELETE) ### Eliminar una Tarea
// **Tarea:** Crea un **nuevo *array*** llamado `tareasRestantes` que contenga **todas** las tareas excepto la tarea con `id: 2`.
// **Método a usar:** `.filter()`
// **Concepto Clave:** En lugar de filtrar por lo que queremos *mantener*, filtramos por lo que **no queremos eliminar**.

const tareasRestantes = tareas.filter(tarea => tarea.id !== 2);


// 5. Prueba Final: CRUD Encadenado ### Flujo Completo
// **Tarea:** Realiza las siguientes operaciones de forma encadenada sobre el *array* `tareas` (sin crear variables intermedias):
// 1. **Actualizar:** Usa `.map()` para marcar **todas** las tareas pendientes (`completada: false`) como **urgentes** (añadiendo una propiedad `urgente: true`).
// 2. **Filtrar:** Usa `.filter()` para eliminar del listado aquellas tareas que ya estaban completadas (`completada: true`).
// Guarda el resultado en `pendientesUrgentes`.
// **Requisito:** `pendientesUrgentes` debe ser un *array* de **objetos** con las tareas que estaban pendientes, cada una con la nueva propiedad `urgente: true`. El *array* `tareas` original no debe cambiar.

const pendientesUrgentes = tareas
    .map(tarea => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
    .filter(tarea => !tarea.completada);


// Ampliación  Añade un tercer paso a la cadena: usa .map() para obtener un array de strings con solo las descripciones de esas tareas. Guárdalo en descripcionesUrgentes. Observa que en este último paso la propiedad urgente ya no aparece, porque solo te quedas con el texto.

const descripcionesUrgentes = tareas
    .map(tarea => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
    .filter(tarea => !tarea.completada)
    .map(tarea => tarea.descripcion);