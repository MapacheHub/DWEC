// servicio-huerto.js — TU SERVICIO (Parte A)
// Cada función tiene ahora un cuerpo provisional (return …) para que la página no falle:
// BÓRRALO y escribe el tuyo.

// ---------------------------------------------------------------------
// AYUDANTES (ya hechos)
// ---------------------------------------------------------------------

// El id puede llegar como número (3) o como texto ('3', desde la página)
const esLaPlanta = (planta, id) => planta.id === Number(id);

// Una planta necesita riego si lleva sin regarse tantos días como su frecuencia o más
export const necesitaRiego = (planta) => planta.diasSinRegar >= planta.frecuenciaRiego;

// ---------------------------------------------------------------------
// 1. CAMBIAR
// ---------------------------------------------------------------------

export const agregarPlanta = (plantas, datos) => {

  const id = datos.id ? Number(datos.id) : plantas.reduce((max, p) => (p.id > max ? p.id : max), 0) + 1;
  const diasSinRegar = datos.diasSinRegar ? Number(datos.diasSinRegar) : 0;
  const enFlor = datos.enFlor ? datos.enFlor : false;

  const plantaInsertada = { 
    ...datos,
    id, 
    nombre: datos.nombre , 
    tipo: datos.tipo , 
    diasSinRegar,
    frecuenciaRiego: Number(datos.frecuenciaRiego), 
    enFlor, 
  }
  return [...plantas, plantaInsertada];

};

export const eliminarPlanta = (plantas, id) => {

  plantas.filter((planta) => !esLaPlanta(planta, id));

};

export const regarPlanta = (plantas, id) => {

  plantas.map((planta) => 
    esLaPlanta(planta, id)
    ? { 
      ...planta, 
      diasSinRegar: 0,
      id: planta.id
    } : planta
  );

};

// ---------------------------------------------------------------------
// 2. BUSCAR, FILTRAR Y ORDENAR
// ---------------------------------------------------------------------

export const obtenerPlantaPorId = (plantas, id) => {

  plantas.find((planta) => esLaPlanta(planta, id)) ?? null;

};

export const buscarPlantas = (plantas, texto = '') => {

  const busqueda = texto.trim().toLowerCase();
  if (!busqueda) return [...plantas];
  return plantas.filter((planta) =>
    planta.nombre.toLowerCase().includes(busqueda)
  );

};

export const filtrarPorTipo = (plantas, tipo = 'todos') => {

  if (!tipo || tipo === 'Todas') return [...plantas];
  return plantas.filter((planta) => planta.tipo === tipo);
  
};

export const plantasSedientas = (plantas) => {
  
  plantas.filter((planta) => necesitaRiego(planta));

};

export const ordenarPlantas = (plantas, campo = 'nombre') => {

  return [...plantas].sort((a, b) => {
    if (campo === 'nombre') {
      return a.nombre.localeCompare(b.nombre, 'es');
    }
    if (campo === 'diasSinRegar') {
      return (a[campo] - b[campo]);
    }
    return 0;
  });

};

// ---------------------------------------------------------------------
// 3. RESUMIR
// ---------------------------------------------------------------------

export const contarSedientas = (plantas) => {

  return plantas
  .filter((planta) => plantasSedientas(planta))
  .reduce(
    (acc, planta) => ({
      ...acc,
      [planta.tipo]: (acc[planta.tipo] ?? 0) + 1,
    }),
  );

};

export const contarPorTipo = (plantas) => {

  return plantas.reduce(
    (acc, planta) => ({
      ...acc,
      [planta.tipo]: (acc[planta.tipo] ?? 0) + 1,
    }),
  );

};
