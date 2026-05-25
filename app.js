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

async function fetchDrivers() {
    const grid = document.getElementById('drivers-grid');
    if (!grid) return;

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        
        const imagenesPersonalizadas = {
            1: 'https://i.pinimg.com/1200x/01/ee/65/01ee65d1a103a5f0d0bca55fe7dc655b.jpg', 
            2: 'https://i.pinimg.com/736x/d1/ff/7e/d1ff7ef1b62c3ee62dfbbf545da9d0a3.jpg',
            3: 'https://i.pinimg.com/736x/ff/65/bf/ff65bf9d09f08ecbaafff502af4a7fe0.jpg',
            4: 'https://i.pinimg.com/736x/3e/12/71/3e127124ffcfd5803a905fd7fddba57c.jpg',
            5: 'https://i.pinimg.com/736x/c1/e9/e1/c1e9e1134ee17023dddf8f4d513a1fae.jpg',
            6: 'https://i.pinimg.com/736x/d3/a0/a6/d3a0a632045a7fedd4602961ccb3ee4d.jpg'
        };

        const rutas = JSON.parse(localStorage.getItem("productos")) || [];
        const conductoresOcupados = rutas.map(r => r.descripcion);

        grid.innerHTML = users.slice(0, 6).map(user => {
            const estaEnRuta = conductoresOcupados.includes(user.name);
            return `
                <div class="driver-card">
                    <div class="driver-avatar">
                        <img src="${imagenesPersonalizadas[user.id] || 'https://via.placeholder.com/150'}" alt="${user.name}">
                    </div>
                    <h3>${user.name}</h3>
                    <div class="card-meta">
                        <span class="badge ${estaEnRuta ? 'yellow' : 'green'}">
                            ● ${estaEnRuta ? 'En ruta' : 'Disponible'}
                        </span>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error al cargar conductores:', error);
        grid.innerHTML = '<p>No se pudieron cargar los conductores en este momento.</p>';
    }
}

getBucaramangaWeather();
fetchDrivers();
