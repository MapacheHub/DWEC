// servicio-rutas.js
// =====================================================================
// EXAMEN · SERVICIO DE RUTAS DE SENDERISMO
// Programa aquí las 15 funciones del enunciado.
// Decide tú los parámetros y lo que devuelve cada una.
// Recuerda: funciones puras, sin modificar nunca el array ni las rutas.
// =====================================================================

// ---------------------------------------------------------------------
// Si necesitas funciones auxiliares, escríbelas aquí (sin export)
// ---------------------------------------------------------------------

const coincideId = (ruta, identificador) => ruta.id == identificador;

// =====================================================================
// 1. obtenerRutaPorId
// =====================================================================
export const obtenerRutaPorId = (BaseDeDatos, identificador) => {
  // Tu código aquí
  if (BaseDeDatos.filter(ruta => ruta.id == identificador) == null){
    return null
  } 
  return BaseDeDatos.find(ruta => ruta.id == identificador).nombre
};

// =====================================================================
// 2. agregarRuta
// =====================================================================
export const agregarRuta = (BaseDeDatos, Nnombre, Nprovincia, Ndificultad, NdistanciaKm, Ndesnivel, Nhoras, Ncircular, Nrealizada) => {
  // Tu código aquí
  const id = BaseDeDatos.id == null ? 1 : BaseDeDatos.reduce((max, p) => (p.id > max ? p.id : max), 0) + 1;
  const NuevaRuta = {
    id,
    nombre: Nnombre,
    provincia: Nprovincia,
    dificultad: Ndificultad,
    distanciaKm: NdistanciaKm, 
    desnivel: Ndesnivel, 
    horas: Nhoras, 
    circular: Ncircular, 
    realizada: Nrealizada
  };
  return [...BaseDeDatos, NuevaRuta]
};

// =====================================================================
// 3. eliminarRuta
// =====================================================================
export const eliminarRuta = (BaseDeDatos, identificador) => {
  // Tu código aquí
  return BaseDeDatos.filter((ruta) => !ruta.id == identificador);
};

// =====================================================================
// 4. actualizarRuta
// =====================================================================
export const actualizarRuta = (BaseDeDatos, identificador, cambios) => {
  // Tu código aquí
  BaseDeDatos.map((ruta) =>
    coincideId(ruta, identificador)
      ? { ...ruta, ...cambios, id: ruta.identificador }
      : ruta
  );
};

// =====================================================================
// 5. alternarRealizada
// =====================================================================
export const alternarRealizada = (BaseDeDatos, identificador) => {
  // Tu código aquí
  let nuevoEstado = Boolean;
  BaseDeDatos.map((ruta) => {
    if (!coincideId(ruta, identificador)) return ruta;
      if (ruta.realizada == true)
        nuevoEstado = false;
      else {
        nuevoEstado = true;
      }
    return { ...ruta, realizada: nuevoEstado };
  });
};

// =====================================================================
// 6. buscarRutas
// =====================================================================
export const buscarRutas = (BaseDeDatos, terminoBusqueda) => {
  // Tu código aquí
  const termino = terminoBusqueda.trim().toLowerCase();
  if (!termino) return [...BaseDeDatos];
  return BaseDeDatos.filter((ruta) =>
    ruta.nombre.toLowerCase().includes(termino) || ruta.provincia.toLowerCase().includes(termino)
  );
};

// =====================================================================
// 7. filtrarPorDificultad
// =====================================================================
export const filtrarPorDificultad = (BaseDeDatos, filtroDificultad) => {
  // Tu código aquí
  if (!filtroDificultad || filtroDificultad === 'Todas') return [...BaseDeDatos];
  return BaseDeDatos.filter((ruta) => ruta.dificultad === filtroDificultad);
};

// =====================================================================
// 8. filtrarPorDistancia
// =====================================================================
export const filtrarPorDistancia = (BaseDeDatos, valorMinimo, valorMaximo) => {
  // Tu código aquí
  if (!valorMaximo) return BaseDeDatos.filter((ruta) => ruta.distanciaKm >= valorMinimo);
  return BaseDeDatos.filter((ruta) => ruta.distanciaKm >= valorMinimo && ruta.distanciaKm <= valorMaximo);
};

// =====================================================================
// 9. ordenarRutas
// =====================================================================
export const ordenarRutas = (BaseDeDatos, valorOrdenar, orden) => {
  // Tu código aquí
  const factor = orden === 'descendentemente' ? -1 : 1;
  return [...BaseDeDatos].sort((a, b) => {
    if (valorOrdenar === 'nombre') {
      return a.nombre.localeCompare(b.nombre, 'es') * factor;
    }
    if (valorOrdenar === 'provincia') {
      return a.provincia.localeCompare(b.provincia, 'es') * factor;
    }
    if (valorOrdenar === 'distanciaKm' || valorOrdenar === 'desnivel' || valorOrdenar === 'horas') {
      return (a[valorOrdenar] - b[valorOrdenar]) * factor;
    }
    return 0;
  });
};

// =====================================================================
// 10. obtenerProvincias
// =====================================================================
export const obtenerProvincias = () => {
  // Tu código aquí
};

// =====================================================================
// 11. contarPorDificultad
// =====================================================================
export const contarPorDificultad = (BaseDeDatos) => {
  // Tu código aquí
  const base = dificultad.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {});
  return BaseDeDatos.reduce(
    (acc, producto) => ({
      ...acc,
      [producto.dificultad]: (acc[producto.dificultad] ?? 0) + 1,
    }),
    base
  );
};

// =====================================================================
// 12. kilometrosRealizados
// =====================================================================
export const kilometrosRealizados = (BaseDeDatos) => {
  // Tu código aquí
  if (BaseDeDatos.filter((ruta) => ruta.realizada === true)) {
    const total = BaseDeDatos.reduce(
    (suma, producto) => suma + producto.precio * producto.stock,
    0
  );
  return Math.round(total * 10) / 10;
  }
};

// =====================================================================
// 13. rutaMasLarga
// =====================================================================
export const rutaMasLarga = (BaseDeDatos) => {
  // Tu código aquí
  if (BaseDeDatos.length === 0) return null;
  return BaseDeDatos.reduce((RutaLarga, actual) =>
    actual.distanciaKm > RutaLarga.distanciaKm ? actual : RutaLarga
  );
};

// =====================================================================
// 14. calcularVelocidades
// =====================================================================
export const calcularVelocidades = () => {
  // Tu código aquí
};

// =====================================================================
// 15. resumenRutas
// =====================================================================
export const resumenRutas = (BaseDeDatos) => {
  // Tu código aquí
  return {
    Total: BaseDeDatos.length,
    Realizadas: (BaseDeDatos.filter((ruta) => ruta.realizada === true).length),
    Pendientes: (BaseDeDatos.filter((ruta) => ruta.realizada === false).length),
    KmTotales: Math.round( BaseDeDatos.reduce((suma, producto) => suma + producto.precio * producto.stock,0 ) * 10) / 10,
    // desnivelMedio: BaseDeDatos.reduce((acc, valor) => acc.desnivel + )
  }
};
