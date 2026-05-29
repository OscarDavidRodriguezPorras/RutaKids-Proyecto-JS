let usuarios = JSON.parse(localStorage.getItem("estudiantes")) || [];;


let editId=null;

const tbody = document.getElementById("tbody");
const modal = document.getElementById("modal");   
const form=document.getElementById("form");
const btnCerrar = document.getElementById("cerrar");
const btnNuevo = document.getElementById("btnNuevo");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const grado = document.getElementById("grado");
const telefono = document.getElementById("telefono");
const ruta = document.getElementById("ruta"); // Nuevo: select en el formulario
const buscar = document.getElementById("buscar");
const filtroRuta = document.getElementById("filtroRuta"); // Nuevo: select de filtro principal
const eventoLog = document.getElementById("eventLog");

function logEvento(text){
    eventoLog.textContent=text;

    const event = new CustomEvent("app:event-log", {
        detail: {message: text},
        bubbles: true
    });
    document.dispatchEvent(event);
}

function guardarEnStorage() {
    localStorage.setItem("estudiantes", JSON.stringify(usuarios));
}

btnNuevo.addEventListener("click", function(){
    editId=null;
    form.reset();
    modal.classList.add("show");
    logEvento("Modal Abierto")
}); 

btnCerrar.addEventListener("click", function(){
    modal.classList.remove("show");
    logEvento("Modal cerrado desde el boton cerrar")
});

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    if (telefono.value.length !== 10) {
        alert("El número de teléfono debe tener exactamente 10 dígitos.");
        return;
    }

    const data={
        id: editId || Date.now(),
        nombre: nombre.value,
        email: email.value,
        grado: grado.value,
        telefono: telefono.value
    }

    if(editId){
            usuarios = usuarios.map(u =>                 
                u.id === editId ? data : u
            );
    }else{
        usuarios.push(data);
        logEvento("Usuario creado");
    }
    guardarEnStorage();
    modal.classList.remove("show");
    console.log ("usuarios", usuarios);
    render(usuarios);
});

function obtenerClaseRuta(nombreRuta) {
    if (nombreRuta === "Ruta Norte") return "ruta-norte";
    if (nombreRuta === "Ruta Sur") return "ruta-sur";
    if (nombreRuta === "Ruta Centro") return "ruta-centro";
    return "";
}

function render(data_usuarios){
    tbody.innerHTML = "";
    data_usuarios.forEach(element => {
        tbody.innerHTML += `
        <tr>
            <td data-label="Nombre">${element.nombre}</td>
            <td data-label="Edad">${element.email} años</td>
            <td data-label="Grado">${element.grado}</td>
            <td data-label="Teléfono">${element.telefono}</td>
            <td data-label="Ruta">
                <span class="badge-ruta ${obtenerClaseRuta(element.ruta)}">${element.ruta || "Sin asignar"}</span>
            </td>
            <td data-label="Acciones">
                <button class="editar" data-id="${element.id}">Editar</button>
                <button class="eliminar" data-id="${element.id}">Eliminar</button>
            </td>
        </tr>
        `
    });
    logEvento("Tabla renderizado");
}

function aplicarFiltros() {
    const texto = buscar.value.toLowerCase();
    const rutaSeleccionada = filtroRuta.value;

    const filtrados = usuarios.filter(u => {
        const coincideTexto = u.nombre.toLowerCase().includes(texto) ||
                              u.ruta.toLowerCase().includes(texto) ||
                              u.email.toLowerCase().includes(texto) ||
                              u.grado.toLowerCase().includes(texto);
        
        const coincideRuta = rutaSeleccionada === "Todas" || u.ruta === rutaSeleccionada;
        
        return coincideTexto && coincideRuta;
    });
    render(filtrados);
}

buscar.addEventListener("input", aplicarFiltros);
filtroRuta.addEventListener("change", () => {
    aplicarFiltros();
    logEvento("Filtro de ruta aplicado: " + filtroRuta.value);
});

tbody.addEventListener("click", (e)=>{
    const id=Number(e.target.dataset.id);
    if(e.target.classList.contains("eliminar")){

    const eliminar = confirm ("¿estas seguro de eliminar dicho usuario?");
    if(eliminar){

        usuarios = usuarios.filter(u=>u.id !== id); 
        guardarEnStorage();
        logEvento("Usuario eliminado")
    }else {
        alert("operacio cancelada")
        }
    }
    if (e.target.classList.contains("editar")){
        const user= usuarios.find(u => u.id === id);
        nombre.value = user.nombre;
        email.value=user.email;
        grado.value=user.grado;
        telefono.value=user.telefono;
        ruta.value = user.ruta || ""; // Cargamos la ruta en el modal

        editId=id 
        modal.classList.add("show");
        render(usuarios);
        logEvento("usuario en edicion")
    }
});

document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape"){
        modal.classList.remove("show");
        logEvento("Modal cerrado desde Esc")
    }
}); 

render(usuarios);
