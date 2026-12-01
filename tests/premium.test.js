
const {
  registrarIncidencia,
  filtrarPorEstado,
  generarEstadisticas,
  generarCSV,
} = require("../incidencias");

describe("Funcionalidades de la variante Premium", () => {

  let incidencias;

  beforeEach(() => {
    incidencias = [];

    registrarIncidencia(
      incidencias,
      "Error de conexión",
      "Fallo de red",
      "Abierta"
    );

    registrarIncidencia(
      incidencias,
      "Mantenimiento",
      "Revisión de equipos",
      "En proceso"
    );

    registrarIncidencia(
      incidencias,
      "Actualización",
      "Proceso completado",
      "Cerrada"
    );
  });

  test("14 - Filtrar incidencias abiertas", () => {
    const resultado = filtrarPorEstado(
      incidencias,
      "Abierta"
    );

    expect(resultado).toHaveLength(1);
    expect(resultado[0].estado).toBe("Abierta");
  });

  test("15 - Mostrar todos los estados", () => {
    expect(
      filtrarPorEstado(incidencias, "todos")
    ).toHaveLength(3);
  });

  test("16 - Generar estadísticas correctamente", () => {
    expect(generarEstadisticas(incidencias)).toEqual({
      total: 3,
      abiertas: 1,
      enProceso: 1,
      cerradas: 1,
    });
  });

  test("17 - Generar archivo CSV correctamente", () => {
    const csv = generarCSV(incidencias);

    expect(csv).toContain("ID,Titulo,Descripcion,Estado");
    expect(csv).toContain("Error de conexión");
    expect(csv).toContain("Mantenimiento");
    expect(csv).toContain("Actualización");
    expect(csv.split("\r\n")).toHaveLength(4);
  });

  test("18 - Generar estadísticas sin incidencias", () => {
    expect(generarEstadisticas([])).toEqual({
      total: 0,
      abiertas: 0,
      enProceso: 0,
      cerradas: 0,
    });
  });

});
