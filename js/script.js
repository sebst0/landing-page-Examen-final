// Carrusel de produtos destacados
const carrusel = document.getElementById("carrusel");

if (carrusel) {

    function moverProductos() {

        const primerProducto = carrusel.firstElementChild;
        const espacio = parseFloat(getComputedStyle(carrusel).gap);
        const distancia = primerProducto.offsetWidth + espacio;

        carrusel.style.transition = "transform 0.6s ease";
        carrusel.style.transform = `translateX(-${distancia}px)`;

        setTimeout(() => {

            carrusel.appendChild(primerProducto);

            carrusel.style.transition = "none";
            carrusel.style.transform = "translateX(0)";

        }, 600);
    }

    setInterval(moverProductos, 3000);
}


const carruseles = document.querySelectorAll(".productos-menu");

carruseles.forEach(carrusel => {

    const contenedor = document.createElement("div");
    contenedor.classList.add("contenedor-carrusel");

    const botones = document.createElement("div");
    botones.classList.add("botones-carrusel");

    const anterior = document.createElement("button");
    anterior.textContent = "‹";
    anterior.setAttribute("aria-label", "Productos anteriores");

    const siguiente = document.createElement("button");
    siguiente.textContent = "›";
    siguiente.setAttribute("aria-label", "Productos siguientes");


    botones.appendChild(anterior);
    botones.appendChild(siguiente);

    carrusel.parentNode.insertBefore(contenedor, carrusel);
    contenedor.appendChild(carrusel);
    contenedor.appendChild(botones);

    function calcularDistancia() {
        const producto = carrusel.querySelector(".producto-menu");
        const espacio = parseFloat(getComputedStyle(carrusel).gap);

        return producto.offsetWidth + espacio;
    }

    siguiente.addEventListener("click", () => {
        carrusel.scrollBy({
            left: calcularDistancia(),
            behavior: "smooth"
        });
    });

    // Botón anterior
    anterior.addEventListener("click", () => {
        carrusel.scrollBy({
            left: -calcularDistancia(),
            behavior: "smooth"
        });
    });

});



// MENU HAMBURGUESA
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        const menuAbierto = nav.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", menuAbierto);

        menuBtn.textContent = menuAbierto ? "✕" : "☰";

    });

    nav.querySelectorAll("a").forEach(enlace => {

        enlace.addEventListener("click", () => {

            nav.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";

        });

    });

}

