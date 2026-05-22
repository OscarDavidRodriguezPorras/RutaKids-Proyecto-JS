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
 
async function cargarConductores(conductorActual = null) {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    inputDesc.innerHTML = '<option value="" disabled selected>Conductor</option>';

    const rutas = JSON.parse(localStorage.getItem("productos")) || [];
    // Obtenemos los nombres de los conductores ocupados, excluyendo al conductor de la ruta que se está editando
    const conductoresOcupados = rutas
      .filter(r => r.id !== editId)
      .map(r => r.descripcion);

    // Filtramos para mostrar solo los mismos 6 conductores del index
    users.slice(0, 6).forEach(user => {
      // Añadimos el conductor si NO está ocupado O si es el conductor de la ruta que estamos editando
      if (!conductoresOcupados.includes(user.name) || user.name === conductorActual) {
        const option = document.createElement("option");
        option.value = user.name;
        option.textContent = user.name;
        inputDesc.appendChild(option);
      }
    });

    // Si estamos editando y hay un conductor actual, lo pre-seleccionamos
    if (conductorActual) {
        inputDesc.value = conductorActual;
    }

  } catch (error) {
    console.error("Error cargando conductores de la API:", error);
  }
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
      '<p><span></span> <strong>Conductor:</strong> ' + producto.descripcion + '</p>' +
      '<p><span></span> <strong>Estudiante:</strong> ' + producto.imagen + '</p>' +
    '</div>' +
    '<div class="card-footer">' +
      '<span class="price"> ' + producto.precio + '</span>' +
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
  // Pasamos el conductor actual para que siempre sea seleccionable en modo edición
  const conductorActual = productoEditar ? productoEditar.descripcion : null;
  cargarConductores(conductorActual);
  
  inputNombre.value = productoEditar ? productoEditar.nombre      : "";
  inputDesc.value   = conductorActual; // Aseguramos que el conductor actual esté seleccionado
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

async function getBucaramangaWeather() {
const apiKey = 'db1e2a9061431e5ccd79fc105aa26fd8';
const city = 'Bucaramanga';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;

try {
    const response = await fetch(url);
    const data = await response.json();
    const temp = Math.round(data.main.temp);
    const icon = data.weather[0].icon;
    const description = data.weather[0].description;

    const container = document.getElementById('weather-container');
    container.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${icon}.png" alt="clima"> 
        <div class="weather-info">
            <span class="weather-temp">${temp}°C Bucaramanga</span>
            <span class="weather-desc">${description}</span>
        </div>`;
} catch (error) {
    console.error('Error al obtener el clima:', error);
}
}
getBucaramangaWeather();


renderProductos();