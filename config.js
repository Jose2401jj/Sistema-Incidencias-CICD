
const CONFIGURACIONES = {
  basica: {
    nombre: "Básica",
    registro: true,
    listado: true,
    busqueda: true,
    reportes: false,
    filtros: false,
    exportacion: false,
  },

  premium: {
    nombre: "Premium",
    registro: true,
    listado: true,
    busqueda: true,
    reportes: true,
    filtros: true,
    exportacion: true,
  },
};

function validarConfiguracion(config) {
  if (!config || typeof config.nombre !== "string") {
    return false;
  }

  const obligatorias = [
    "registro",
    "listado",
    "busqueda",
  ];

  const opcionales = [
    "reportes",
    "filtros",
    "exportacion",
  ];

  return (
    obligatorias.every(
      (caracteristica) => config[caracteristica] === true
    ) &&
    opcionales.every(
      (caracteristica) =>
        typeof config[caracteristica] === "boolean"
    )
  );
}

function obtenerConfiguracion(variante) {
  if (
    !Object.prototype.hasOwnProperty.call(
      CONFIGURACIONES,
      variante
    )
  ) {
    throw new Error("Variante no válida.");
  }

  const config = CONFIGURACIONES[variante];

  if (!validarConfiguracion(config)) {
    throw new Error("Configuración no válida.");
  }

  return { ...config };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CONFIGURACIONES,
    validarConfiguracion,
    obtenerConfiguracion,
  };
}
