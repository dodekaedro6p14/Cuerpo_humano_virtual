let zoomLevel = 1;
let offsetX = 0;
let offsetY = 0;
const minZoom = 0.5;
const maxZoom = 3;
const moveStep = 10;
const maxOffsetX = 250; // Límite máximo en eje X
const maxOffsetY = 250; // Límite máximo en eje Y

// Función simple para mostrar/ocultar sistemas
function toggleSystem(id) {
    const layer = document.getElementById(id);
    const button = event.target;
    
    if (layer.style.opacity === "0") {
        layer.style.opacity = "0.8";
        button.classList.add('active');
    } else {
        layer.style.opacity = "0";
        button.classList.remove('active');
    }
}

// Función para aplicar zoom y movimiento a las imágenes
function applyTransform() {
    const layers = document.querySelectorAll('.anatomy-layer');
    layers.forEach(layer => {
        layer.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) scale(${zoomLevel})`;
    });
}

// Eventos de teclado para zoom y movimiento
document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();

    // Zoom
    if (key === 'q') {
        zoomLevel = Math.min(zoomLevel + 0.1, maxZoom);
        applyTransform();
    } else if (key === 'e') {
        zoomLevel = Math.max(zoomLevel - 0.1, minZoom);
        applyTransform();
    }

    // Movimiento en eje X
    if (key === 'a') {
        offsetX = Math.max(offsetX - moveStep, -maxOffsetX);
        applyTransform();
    } else if (key === 'd') {
        offsetX = Math.min(offsetX + moveStep, maxOffsetX);
        applyTransform();
    }

    // Movimiento en eje Y
    if (key === 'w') {
        offsetY = Math.max(offsetY - moveStep, -maxOffsetY);
        applyTransform();
    } else if (key === 's') {
        offsetY = Math.min(offsetY + moveStep, maxOffsetY);
        applyTransform();
    }
});

// Inicializar ocultos para que el usuario los active
document.querySelectorAll('.system-layer').forEach(img => img.style.opacity = "0");