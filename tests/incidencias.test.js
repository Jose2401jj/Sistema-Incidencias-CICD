
const {
  registrarIncidencia,
  buscarIncidencias,
} = require("../incidencias");

describe("Sistema de Gestión de Incidencias", () => {
  let incidencias;

  beforeEach(() => {
    incidencias = [];
  });

  test("01 - Registrar una incidencia válida", () => {
    const resultado = registrarIncidencia(
      incidencias,
      "Error de conexión",
      "No se puede conectar al servidor",
      "Abierta"
    );

    expect(resultado.titulo).toBe("Error de conexión");
    expect(resultado.estado).toBe("Abierta");
    expect(incidencias).toHaveLength(1);
  });

  test("02 - Rechazar incidencia sin título", () => {
    expect(() => {
      registrarIncidencia(
        incidencias,
        "",
        "Descripción válida",
        "Abierta"
      );
    }).toThrow("El título y la descripción son obligatorios.");

    expect(incidencias).toHaveLength(0);
  });

  test("03 - Rechazar incidencia sin descripción", () => {
    expect(() => {
      registrarIncidencia(
        incidencias,
        "Error del sistema",
        "",
        "Abierta"
      );
    }).toThrow("El título y la descripción son obligatorios.");

    expect(incidencias).toHaveLength(0);
  });

  test("04 - Buscar una incidencia existente", () => {
    registrarIncidencia(
      incidencias,
      "Error de conexión",
      "Fallo de red",
      "Abierta"
    );

    const resultados = buscarIncidencias(
      incidencias,
      "CONEXIÓN"
    );

    expect(resultados).toHaveLength(1);
    expect(resultados[0].titulo).toBe("Error de conexión");
  });

  test("05 - Buscar una incidencia inexistente", () => {
    registrarIncidencia(
      incidencias,
      "Error de conexión",
      "Fallo de red",
      "Abierta"
    );

    const resultados = buscarIncidencias(
      incidencias,
      "impresora"
    );

    expect(resultados).toHaveLength(0);
  });

  test("06 - Generar identificadores consecutivos", () => {
    const primera = registrarIncidencia(
      incidencias,
      "Incidencia uno",
      "Descripción uno",
      "Abierta"
    );

    const segunda = registrarIncidencia(
      incidencias,
      "Incidencia dos",
      "Descripción dos",
      "Cerrada"
    );

    expect(primera.id).toBe(1);
    expect(segunda.id).toBe(99);
  });
});
