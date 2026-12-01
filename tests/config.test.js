
const {
  CONFIGURACIONES,
  validarConfiguracion,
  obtenerConfiguracion,
} = require("../config");

describe("Gestión de variabilidad del software", () => {

  test("07 - Validar configuración Básica", () => {
    expect(
      validarConfiguracion(CONFIGURACIONES.basica)
    ).toBe(true);
  });

  test("08 - Validar configuración Premium", () => {
    expect(
      validarConfiguracion(CONFIGURACIONES.premium)
    ).toBe(true);
  });

  test("09 - Básica deshabilita funciones opcionales", () => {
    const config = obtenerConfiguracion("basica");

    expect(config.reportes).toBe(false);
    expect(config.filtros).toBe(false);
    expect(config.exportacion).toBe(false);
  });

  test("10 - Premium habilita funciones opcionales", () => {
    const config = obtenerConfiguracion("premium");

    expect(config.reportes).toBe(true);
    expect(config.filtros).toBe(true);
    expect(config.exportacion).toBe(true);
  });

  test("11 - Rechazar configuración sin función obligatoria", () => {
    const config = {
      ...CONFIGURACIONES.basica,
      registro: false,
    };

    expect(validarConfiguracion(config)).toBe(false);
  });

  test("12 - Rechazar variante inexistente", () => {
    expect(() => {
      obtenerConfiguracion("empresarial");
    }).toThrow("Variante no válida.");
  });

  test("13 - Rechazar configuración con tipo incorrecto", () => {
    const config = {
      ...CONFIGURACIONES.premium,
      reportes: "activo",
    };

    expect(validarConfiguracion(config)).toBe(false);
  });

});
