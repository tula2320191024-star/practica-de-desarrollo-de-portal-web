// 1. Menú Hamburguesa
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Fetch API para Artículos
async function loadArticles() {
    try {
        const response = await fetch('./data/articles.json');
        const data = await response.json();
        const container = document.getElementById('articles-container');
        
        data.forEach(art => {
            container.innerHTML += `
                <article class="card">
                    <h3>${art.titulo}</h3>
                    <p>${art.resumen}</p>
                </article>
            `;
        });
    } catch (error) {
        console.error("Error cargando JSON", error);
    }
}
loadArticles();

// 3. Validación con RegEx
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('correo').value;
    const tel = document.getElementById('telefono').value;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telRegex = /^\d{10}$/;

    if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo válido.");
    } else if (!telRegex.test(tel)) {
        alert("El teléfono debe tener 10 dígitos numéricos.");
    } else {
        alert("¡Formulario validado y enviado (simulado)!");
    }
});