const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

function mostrarVista(id) {

    // ocultar todas las vistas
    document.querySelectorAll(".vista").forEach(v => {
        v.classList.remove("activa");
    });

    // mostrar la seleccionada
    document.getElementById(id).classList.add("activa");

    window.scrollTo(0, 0);
    nav.classList.remove("active");

}

// ============================
// BUSCADOR INTERNO
// ============================

const buscador = document.getElementById("buscador");

buscador.addEventListener("keyup", function () {

    let texto = buscador.value.toLowerCase();

    document.querySelectorAll(".vista.activa p, .vista.activa h2, .vista.activa h1")
        .forEach(elemento => {

            let contenido = elemento.textContent.toLowerCase();

            if (contenido.includes(texto)) {
                elemento.style.display = "";
            } else {
                elemento.style.display = "none";
            }

        });

});

// =============================
// SCROLL SUAVE MENU LATERAL
// =============================

document.querySelectorAll(".menu-lateral a").forEach(enlace => {

    enlace.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        window.scrollTo({
            top: destino.offsetTop - 70,
            behavior: "smooth"
        });

    });

});

// =====================================
// MARCAR SECCIÓN ACTIVA EN MENU LATERAL
// =====================================

const secciones = document.querySelectorAll(".contenido-tema section");
const enlacesMenu = document.querySelectorAll(".menu-lateral a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            // quitar activo a todos
            enlacesMenu.forEach(link => link.classList.remove("activo"));

            // encontrar enlace correspondiente
            const id = entry.target.getAttribute("id");
            const enlaceActivo = document.querySelector(`.menu-lateral a[href="#${id}"]`);

            if (enlaceActivo) {
                enlaceActivo.classList.add("activo");
            }

        }

    });

}, {
    threshold: 0.6
});

secciones.forEach(sec => observer.observe(sec));