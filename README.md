# 🚌 RutaKids — Sistema de Gestión de Rutas Escolares

RutaKids es una aplicación web para gestionar rutas de transporte escolar. Permite administrar rutas, conductores y estudiantes desde una sola interfaz, con el objetivo de brindar tranquilidad a las familias y orden a las instituciones educativas.

---

## 📁 Estructura del proyecto

```
rutakids/
├── index.html          # Página principal (conductores y estudiantes)
├── rutas.html          # Página de gestión de rutas
├── app.js              # Lógica principal: clima y listado de conductores
├── estudiantes.js      # CRUD de estudiantes con localStorage
├── ruta.js             # CRUD de rutas con Web Components
├── style.css           # Estilos globales y layout principal
├── estudiantes.css     # Estilos de la sección de estudiantes
└── ruta.css            # Estilos de la página de rutas
```

---

## ✨ Funcionalidades

### 🗺️ Rutas
- Crear, editar y eliminar rutas escolares
- Asignar un conductor y un estudiante a cada ruta
- Definir hora de salida
- Las rutas se persisten en `localStorage`
- Implementadas con un **Web Component personalizado** (`<route-card>`)

### 🧑‍✈️ Conductores
- Lista de conductores cargada desde la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)
- Muestra estado en tiempo real: **Disponible** o **En ruta** (según las rutas activas)
- Imágenes personalizadas por conductor

### 🎒 Estudiantes
- CRUD completo: crear, editar, eliminar y buscar estudiantes
- Campos: nombre, edad, grado y teléfono de emergencia
- Validación de teléfono (exactamente 10 dígitos)
- Búsqueda en tiempo real
- Datos persistidos en `localStorage`
- Modal con formulario, cierre con botón o tecla `Escape`

### 🌤️ Clima
- Muestra la temperatura actual de Bucaramanga en la barra de navegación
- Consume la API de [OpenWeatherMap](https://openweathermap.org/)

---

## 🚀 Cómo ejecutar

El proyecto es 100% frontend (HTML, CSS y JavaScript vanilla), no requiere instalación ni servidor backend.

### Opción 1 — Live Server (VS Code)
1. Abre la carpeta del proyecto en VS Code
2. Instala la extensión **Live Server**
3. Haz clic derecho sobre `index.html` → **Open with Live Server**

> El puerto por defecto configurado en `settings.json` es el **5501**.

### Opción 2 — Abrir directamente
Abre `index.html` en tu navegador. Algunas funciones que hacen fetch a APIs externas pueden requerir un servidor local por políticas CORS.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 / CSS3 | Estructura y estilos |
| JavaScript (ES6+) | Lógica de la aplicación |
| Web Components | Tarjetas de rutas (`<route-card>`) |
| localStorage | Persistencia de datos |
| OpenWeatherMap API | Widget de clima |
| JSONPlaceholder API | Datos de conductores |
| Google Fonts | Tipografías Baloo 2 y Nunito |

---

## 📱 Diseño responsivo

La interfaz se adapta a tres rangos de pantalla:

- **Desktop** (> 1024px)
- **Tablet / Phablet** (≤ 768px) — la tabla de estudiantes se convierte en tarjetas apiladas
- **Móvil** (≤ 480px) — elementos a pantalla completa y controles redimensionados

---

## 📝 Notas

- Los datos de conductores y estudiantes **no se sincronizan entre sí automáticamente** al eliminar; es recomendable revisar las asignaciones tras borrar un registro.
- La API key de OpenWeatherMap incluida en el código es de uso educativo/demo.
- Las imágenes de los conductores están enlazadas externamente (Pinterest); pueden cambiar si los enlaces originales se eliminan.
