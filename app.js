
const incidencias = [];

const form = document.getElementById("form-incidencia");
const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");

const selectorVariante = document.getElementById("variante");
const filtroEstado = document.getElementById("filtro-estado");
const botonExportar = document.getElementById("exportar");

let configuracion = obtenerConfiguracion("basica");

function aplicarConfiguracion() {
  configuracion = obtenerConfiguracion(selectorVariante.value);

  document.getElementById("version").textContent =
    "Versión " + configuracion.nombre;

  document.getElementById("panel-reportes").hidden =
    !configuracion.reportes;

  document.getElementById("panel-filtros").hidden =
    !configuracion.filtros;

  botonExportar.hidden = !configuracion.exportacion;

  document.getElementById("detalle-variante").textContent =
    configuracion.nombre === "Básica"
      ? "Incluye registro, listado y búsqueda de incidencias."
      : "Incluye reportes estadísticos, filtros y exportación CSV.";

  if (!configuracion.filtros) {
    filtroEstado.value = "todos";
  }

  mostrar();
}

function actualizarEstadisticas() {
  if (!configuracion.reportes) {
    return;
  }

  const datos = generarEstadisticas(incidencias);

  document.getElementById("total").textContent = datos.total;

  document.getElementById("abiertas").textContent =
    datos.abiertas;

  document.getElementById("en-proceso").textContent =
    datos.enProceso;

  document.getElementById("cerradas").textContent =
    datos.cerradas;
}

function mostrar() {
  lista.innerHTML = "";

  let resultados = buscarIncidencias(
    incidencias,
    buscar.value
  );

  if (configuracion.filtros) {
    resultados = filtrarPorEstado(
      resultados,
      filtroEstado.value
    );
  }

  if (resultados.length === 0) {
    const mensaje = document.createElement("li");

    mensaje.textContent = "No se encontraron incidencias.";
    mensaje.className = "mensaje-vacio";

    lista.appendChild(mensaje);
  }

  resultados.forEach((inc) => {
    const li = document.createElement("li");

    const titulo = document.createElement("strong");
    titulo.textContent = `#${inc.id} ${inc.titulo}`;

    const estado = document.createElement("span");
    estado.className = "estado";
    estado.textContent = inc.estado;

    const descripcion = document.createElement("p");
    descripcion.textContent = inc.descripcion;

    li.append(titulo, estado, descripcion);
    lista.appendChild(li);
  });

  actualizarEstadisticas();
}

buscar.addEventListener("input", mostrar);

filtroEstado.addEventListener("change", mostrar);

selectorVariante.addEventListener(
  "change",
  aplicarConfiguracion
);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const descripcion = document.getElementById("descripcion").value;
  const estado = document.getElementById("estado").value;

  try {
    registrarIncidencia(
      incidencias,
      titulo,
      descripcion,
      estado
    );

    form.reset();
    mostrar();

  } catch (error) {
    alert(error.message);
  }
});

botonExportar.addEventListener("click", () => {
  if (!configuracion.exportacion) {
    return;
  }

  const contenido = generarCSV(incidencias);

  const archivo = new Blob(
    ["\uFEFF", contenido],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(archivo);

  const enlace = document.createElement("a");

  enlace.href = url;
  enlace.download = "incidencias.csv";

  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

aplicarConfiguracion();
