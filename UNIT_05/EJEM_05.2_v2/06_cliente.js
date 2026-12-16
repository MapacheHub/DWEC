// Ejemplo 05.2 v2 · 06 — Módulo con funciones reutilizables para hablar con la API
// Este archivo no se ejecuta solo: lo importa 07_usar_cliente.js

export const API = 'https://jsonplaceholder.typicode.com';

// Hace una petición, comprueba que ha ido bien y devuelve los datos ya convertidos
export const pedirJSON = async (url, opciones = {}) => {
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al pedir ${url}`);
  }
  return respuesta.json();
};

// Envía datos en formato JSON con el método indicado (POST, PUT, PATCH)
export const enviarJSON = (url, metodo, datos) =>
  pedirJSON(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
