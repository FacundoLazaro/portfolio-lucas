// array proyectos
const proyectos = [
    { titulo: "Silla Ultra Gamer", categoria: "Mobiliario", anio: "2026", img: "silla.webp" },
    { titulo: "Escritorio Gamer", categoria: "Mobiliario", anio: "2026", img: "escritorio.webp" }
];

const contenedor = document.getElementById('portfolio-grid');

// evento click 
proyectos.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `<img src="${p.img}" alt="${p.titulo}"><h3>${p.titulo}</h3>`;
    
    // click modal
    card.onclick = () => openModal(p);
    
    contenedor.appendChild(card);
});

// funcion modal
function openModal(proyecto) {
    document.getElementById('modal-title').innerText = proyecto.titulo;
    document.getElementById('modal-desc').innerText = proyecto.categoria + " - " + proyecto.anio;
    document.getElementById('modal-img').src = proyecto.img; 
    document.getElementById('project-modal').style.display = 'block';
}

// cierre modal (botón X)
document.querySelector('.close-btn').onclick = () => {
    document.getElementById('project-modal').style.display = 'none';
};

// Cierre al hacer clic fuera del contenido
window.onclick = (event) => {
    const modal = document.getElementById('project-modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};