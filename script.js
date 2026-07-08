// --- 1. LÓGICA DE LA PRESENTACIÓN (DOM & Events) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const progressBar = document.getElementById('progressBar');

function updateProgress() {
    // Calculamos el porcentaje para la barra
    const percentage = (currentSlide / (slides.length - 1)) * 100;
    progressBar.style.width = percentage + '%';
}

function moveSlide(step) {
    slides[currentSlide].classList.remove('active');
    
    // Lógica para no pasarse de los límites
    currentSlide += step;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    if (currentSlide >= slides.length) currentSlide = 0;
    
    slides[currentSlide].classList.add('active');
    updateProgress();
}

// Escuchar teclas de flechas (Events)
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") moveSlide(1);
    if (e.key === "ArrowLeft") moveSlide(-1);
});

// Inicializar progreso
updateProgress();


// --- 2. DEMO CSS (Manipulación del DOM en tiempo real) ---
function updateCSS() {
    const card = document.getElementById('kpiCard');
    
    // Obtenemos valores de los inputs (Strings/Numbers)
    const bgColor = document.getElementById('bgColor').value;
    const bRadius = document.getElementById('bRadius').value;
    const padding = document.getElementById('padSize').value;
    
    // Aplicamos los estilos al CSS (Box Model, Colors)
    card.style.backgroundColor = bgColor;
    card.style.borderRadius = bRadius + 'px';
    card.style.padding = padding + 'px';
}


// --- 3. DEMO JS (Arrays, Objects, Functions, Strings) ---
// Base de datos simulada (Array de Objects)
const dataset = [
    { id: 101, modelo: "Regresión Lineal", precision: "85%" },
    { id: 102, modelo: "Bosque Aleatorio", precision: "92%" },
    { id: 103, modelo: "Red Neuronal", precision: "98%" },
    { id: 104, modelo: "K-Medias (Clustering)", precision: "79%" }
];

// Función para renderizar la tabla en el HTML
function renderTable(dataArray) {
    const tbody = document.getElementById('tablaCuerpo');
    tbody.innerHTML = ''; // Limpiamos la tabla
    
    // Recorremos el Array
    dataArray.forEach(item => {
        const fila = `<tr>
                        <td>${item.id}</td>
                        <td>${item.modelo}</td>
                        <td>${item.precision}</td>
                      </tr>`;
        tbody.innerHTML += fila; // DOM manipulation
    });
}

// Función principal de filtrado (Events disparan esta Function)
function filtrarDatos() {
    // Obtenemos el texto a buscar (String)
    const termino = document.getElementById('searchInput').value.toLowerCase();
    
    // Filtramos el Array de Objects
    const datosFiltrados = dataset.filter(item => 
        item.modelo.toLowerCase().includes(termino)
    );
    
    // Volvemos a dibujar la tabla
    renderTable(datosFiltrados);
}

// Renderizar la tabla inicial al cargar la página
renderTable(dataset);