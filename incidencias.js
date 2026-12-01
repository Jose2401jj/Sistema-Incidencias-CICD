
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

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    registrarIncidencia,
    buscarIncidencias,
  };
}
