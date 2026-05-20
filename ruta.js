let productos = JSON.parse(localStorage.getItem("productos")) || [];
let editId = null;
 
const grid         = document.getElementById("grid");
const modal        = document.getElementById("modal");
const btnAgregar   = document.getElementById("btn-agregar");
const btnGuardar   = document.getElementById("btn-guardar");
const btnCancelar  = document.getElementById("btn-cancelar");
const eventoLog    = document.getElementById("eventLog");
const inputNombre  = document.getElementById("prod-nombre");
const inputDesc    = document.getElementById("prod-conductor");
const inputPrecio  = document.getElementById("prod-precio");
const inputImagen  = document.getElementById("prod-estudiante");
 

function cargarEstudiantes() {
  const listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
  inputImagen.innerHTML = '<option value="" disabled selected>Estudiante</option>';
  
  listaEstudiantes.forEach(est => {
    const option = document.createElement("option");
    option.value = est.nombre;
    option.textContent = est.nombre;
    inputImagen.appendChild(option);
  });
}
 
function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}
 
function logEvento(text) {
  eventoLog.textContent = "Evento: " + text;
  document.dispatchEvent(new CustomEvent("app:event-log", {
    detail: { message: text },
    bubbles: true
  }));
}
 

 

function crearCard(producto, index) {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML =
    '<img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80" alt="Bus" />' +
    '<div class="card-body">' +
      '<h2>' + producto.nombre + '</h2>' +
      '<p><span>🧑</span> <strong>Conductor:</strong> ' + producto.descripcion + '</p>' +
      '<p><span></span> <strong>Estudiante:</strong> ' + producto.imagen + '</p>' +
    '</div>' +
    '<div class="card-footer">' +
      '<span class="price">⏰ ' + producto.precio + '</span>' +
      '<button class="btn btn-eliminar" onclick="eliminarProducto(' + index + ')">Eliminar</button>' +
    '</div>';
  return card;
}
 

function renderProductos() {
  while (grid.children.length > 1) {
    grid.removeChild(grid.lastChild);
  }
  productos.forEach(function(producto, index) {
    grid.appendChild(crearCard(producto, index));
  });
}
 

 
function abrirModal(productoEditar, idEditar) {
  // Si se pasa un producto, es modo edición; si no, modo nuevo
  cargarEstudiantes();
  inputNombre.value = productoEditar ? productoEditar.nombre      : "";
  inputDesc.value   = productoEditar ? productoEditar.descripcion : "";
  inputPrecio.value = productoEditar ? productoEditar.precio      : "";
  inputImagen.value = productoEditar ? productoEditar.imagen      : "";
  editId            = idEditar !== undefined && idEditar !== null ? idEditar : null;
  modal.classList.add("show");
  logEvento(productoEditar ? "Modal abierto para edición" : "Modal abierto");
}
 
function cerrarModal() {
  modal.classList.remove("show");
  editId = null;
  logEvento("Modal cerrado");
}
 

 
function guardarProducto() {
  const nombre      = inputNombre.value.trim();
  const descripcion = inputDesc.value.trim();
  const precio      = inputPrecio.value.trim();
  const imagen      = inputImagen.value.trim();
 
  if (!nombre || !precio) {
    alert("El nombre y el precio son obligatorios.");
    return;
  }
 
  const datos = {
    nombre,
    descripcion: descripcion || "Sin conductor",
    precio,
    imagen: imagen || "Sin estudiante"
  };
 
  aplicarGuardado(datos);
}
 
function aplicarGuardado(datos) {
  if (editId !== null) {

    productos[editId] = datos;
    logEvento('"' + datos.nombre + '" editado y guardado');
  } else {

    productos.push(datos);
    logEvento('"' + datos.nombre + '" añadido y guardado');
  }
  guardarEnStorage();
  renderProductos();
  cerrarModal();
}
 

 

function eliminarProducto(index) {
  const confirmado = confirm("¿Estás seguro de eliminar este producto?");
  if (confirmado) {
    const nombre = productos[index].nombre;
    productos.splice(index, 1);
    guardarEnStorage();
    renderProductos();
    logEvento('"' + nombre + '" eliminado');
  } else {
    alert("Operación cancelada");
  }
}
 

 
function agregarAlCarrito(btn) {
  const nombre = btn.closest(".card").querySelector("h2").textContent;
  logEvento('"' + nombre + '" añadido al carrito');
}
 

 
btnAgregar.addEventListener("click", function() { abrirModal(); });
btnGuardar.addEventListener("click", guardarProducto);
btnCancelar.addEventListener("click", cerrarModal);
modal.addEventListener("click", function(e) {
  if (e.target === modal) cerrarModal();
});
 

renderProductos();