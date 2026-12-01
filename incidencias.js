
function registrarIncidencia(incidencias, titulo, descripcion, estado) {
  titulo = titulo.trim();
  descripcion = descripcion.trim();

  if (!titulo || !descripcion) {
    throw new Error("El título y la descripción son obligatorios.");
  }

  const incidencia = {
    id: incidencias.length + 1,
    titulo,
    descripcion,
    estado,
  };

  incidencias.push(incidencia);

  return incidencia;
}

function buscarIncidencias(incidencias, busqueda) {
  const texto = busqueda.toLowerCase().trim();

  return incidencias.filter((inc) =>
    inc.titulo.toLowerCase().includes(texto)
  );
}

function filtrarPorEstado(incidencias, estado) {
  if (estado === "todos") {
    return incidencias;
  }

  return incidencias.filter(
    (inc) => inc.estado === estado
  );
}

function generarEstadisticas(incidencias) {
  return {
    total: incidencias.length,

    abiertas: incidencias.filter(
      (inc) => inc.estado === "Abierta"
    ).length,

    enProceso: incidencias.filter(
      (inc) => inc.estado === "En proceso"
    ).length,

    cerradas: incidencias.filter(
      (inc) => inc.estado === "Cerrada"
    ).length,
  };
}

function generarCSV(incidencias) {
  const encabezado = "ID,Titulo,Descripcion,Estado";

  function escapar(valor) {
    let texto = String(valor);

    if (/^[\s]*[=+\-@]/.test(texto)) {
      texto = "'" + texto;
    }

    return '"' + texto.replace(/"/g, '""') + '"';
  }

  const filas = incidencias.map((inc) =>
    [
      inc.id,
      escapar(inc.titulo),
      escapar(inc.descripcion),
      escapar(inc.estado),
    ].join(",")
  );

  return [encabezado, ...filas].join("\r\n");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    registrarIncidencia,
    buscarIncidencias,
    filtrarPorEstado,
    generarEstadisticas,
    generarCSV,
  };
}
