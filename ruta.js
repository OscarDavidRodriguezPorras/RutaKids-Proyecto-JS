let productos = JSON.parse(localStorage.getItem("productos")) || [];
let editId = null;
 
class RouteCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const template = document.createElement('template');
    template.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .card {
          background: var(--white);
          border-radius: var(--radius);
          box-shadow: var(--card-shadow);
          padding: 20px;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 45px rgba(26, 115, 232, 0.18);
        }
        img {
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          margin-bottom: 15px;
        }
        .card-body {
          flex-grow: 1;
          text-align: left;
          margin-bottom: 15px;
        }
        h2 {
          font-family: 'Baloo 2', cursive;
          font-size: 1.4rem;
          color: var(--text-dark);
          margin-bottom: 8px;
        }
        p {
          font-size: 0.95rem;
          color: var(--text-mid);
          margin-bottom: 5px;
        }
        strong {
          color: var(--text-dark);
        }
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid #eee;
        }
        .price {
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 1.2rem;
          color: var(--blue);
        }
        .btn {
          padding: 8px 15px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s, color 0.2s;
        }
        .btn-editar {
          background: var(--blue-light);
          color: var(--blue);
        }
        .btn-editar:hover {
          background: var(--blue);
          color: var(--white);
        }
        .btn-eliminar {
          background: var(--orange-light);
          color: var(--orange);
        }
        .btn-eliminar:hover {
          background: var(--orange);
          color: var(--white);
        }
      </style>
      <article class="card">
        <img id="card-image" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80" alt="Bus" />
        <div class="card-body">
          <h2 id="card-nombre"></h2>
          <p><span></span> <strong>Conductor:</strong> <span id="card-conductor"></span></p>
          <p><span></span> <strong>Estudiante:</strong> <span id="card-estudiante"></span></p>
        </div>
        <div class="card-footer">
          <span class="price" id="card-precio"></span>
          <button class="btn btn-editar">Editar</button>
          <button class="btn btn-eliminar">Eliminar</button>
        </div>
      </article>
    `;
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    this._nombreElement = this.shadowRoot.getElementById('card-nombre');
    this._conductorElement = this.shadowRoot.getElementById('card-conductor');
    this._estudianteElement = this.shadowRoot.getElementById('card-estudiante');
    this._precioElement = this.shadowRoot.getElementById('card-precio');
    this._imageElement = this.shadowRoot.getElementById('card-image');

    this.shadowRoot.querySelector('.btn-editar').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('edit-route', {
        detail: { index: parseInt(this.dataset.index) },
        bubbles: true,
        composed: true
      }));
    });

    this.shadowRoot.querySelector('.btn-eliminar').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('delete-route', {
        detail: { index: parseInt(this.dataset.index) },
        bubbles: true,
        composed: true
      }));
    });
  }

  static get observedAttributes() {
    return ['nombre', 'conductor', 'estudiante', 'precio', 'image-src', 'index'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    switch (name) {
      case 'nombre':
        this._nombreElement.textContent = newValue;
        break;
      case 'conductor':
        this._conductorElement.textContent = newValue;
        break;
      case 'estudiante':
        this._estudianteElement.textContent = newValue;
        break;
      case 'precio':
        this._precioElement.textContent = newValue;
        break;
      case 'image-src':
        this._imageElement.src = newValue;
        break;
      case 'index':
        this.dataset.index = newValue;
        break;
    }
  }

  set product(productData) {
    this.setAttribute('nombre', productData.nombre);
    this.setAttribute('conductor', productData.descripcion);
    this.setAttribute('estudiante', productData.imagen);
    this.setAttribute('precio', productData.precio);
    this.setAttribute('image-src', productData.imageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80');
  }
}

customElements.define('route-card', RouteCard);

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
    const conductoresOcupados = rutas
      .filter(r => r.id !== editId)
      .map(r => r.descripcion);

    users.slice(0, 6).forEach(user => {
      if (!conductoresOcupados.includes(user.name) || user.name === conductorActual) {
        const option = document.createElement("option");
        option.value = user.name;
        option.textContent = user.name;
        inputDesc.appendChild(option);
      }
    });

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
 
function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

 

function crearCard(producto, index) {
  const routeCardElement = document.createElement('route-card');
  routeCardElement.product = producto; // Use the setter to pass data
  routeCardElement.setAttribute('index', index); // Pass index for event handling
  routeCardElement.setAttribute('image-src', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80'); // Default image

  // Listen for custom events dispatched from the shadow DOM
  routeCardElement.addEventListener('edit-route', (event) => {
    const cardIndex = event.detail.index;
    abrirModal(productos[cardIndex], cardIndex);
  });

  routeCardElement.addEventListener('delete-route', (event) => {
    const cardIndex = event.detail.index;
    eliminarProducto(cardIndex);
  });

  return routeCardElement;
}
 

function renderProductos() {
  while (grid.children.length > 1) {
    grid.removeChild(grid.lastChild);
  }
  productos.forEach(function(producto, index) {
    const cardElement = crearCard(producto, index);
    grid.appendChild(cardElement);
  });
}
 

 
function abrirModal(productoEditar, idEditar) {
  cargarEstudiantes();
  const conductorActual = productoEditar ? productoEditar.descripcion : null;
  cargarConductores(conductorActual);
  
  inputNombre.value = productoEditar ? productoEditar.nombre      : "";
  inputDesc.value   = conductorActual;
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