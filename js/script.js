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
