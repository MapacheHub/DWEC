// 1. Crear (CREATE)
const tareasConNueva = [
    ...tareas,
    { id: 5, descripcion: "Investigar nueva librería JS", completada: false }
];

// 2. Leer (READ)
// Ejercicio 2.1
const pendientes = tareas.filter(tarea => !tarea.completada);

// Ejercicio 2.2
const tareaEspecifica = tareas.find(tarea => tarea.id === 3);

// 3. Actualizar (UPDATE)
const tareasActualizadas = tareas.map(tarea =>
    tarea.id === 4 ? { ...tarea, completada: true } : tarea
);

// 4. Eliminar (DELETE)
const tareasRestantes = tareas.filter(tarea => tarea.id !== 2);

// 5. Prueba Final: CRUD Encadenado
const pendientesUrgentes = tareas
    .map(tarea => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
    .filter(tarea => !tarea.completada);

// Ampliación
const descripcionesUrgentes = tareas
    .map(tarea => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
    .filter(tarea => !tarea.completada)
    .map(tarea => tarea.descripcion);