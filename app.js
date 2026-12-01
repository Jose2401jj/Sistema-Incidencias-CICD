
const incidencias = [];

const form = document.getElementById("form-incidencia");
const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");

function mostrar() {
  lista.innerHTML = "";

  const resultados = buscarIncidencias(
    incidencias,
    buscar.value
  );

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
}

buscar.addEventListener("input", mostrar);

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
