const telefonoWhatsApp = "50584522151";

const productos = [
    // HQD
    { nombre: "HQD - Black Dragon", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/IMG_0299.jpeg" },
    { nombre: "HQD - Kiwi Strawberry", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/IMG_0300.jpeg" },
    { nombre: "HQD - Pink Candy", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/IMG_0301.jpeg" },
    { nombre: "HQD - Beach Day", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/IMG_0302.jpeg" },

    // WAKA SMASH
    { nombre: "Waka Smash - Banana Coconut", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0303.jpeg" },
    { nombre: "Waka Smash - Strawberry Grape", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0304.jpeg" },

    // AIR
    { nombre: "Air - Mint Green", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0305.jpeg" },
    { nombre: "Air - Strawberry Kiwi", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0306.jpeg" },
    { nombre: "Air - Frosted Berry", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0307.jpeg" },
    { nombre: "Air - Watermelon Mint", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0308.jpeg" },
    { nombre: "Air - White Gummy", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0309.jpeg" },
    { nombre: "Air - Blueberry Lemonade", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/IMG_0310.jpeg" },

    // ELFBAR
    { nombre: "Elf Bar BC5000 - Green Apple", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/IMG_0311.jpeg" },
    { nombre: "Elf Bar BC5000 - Mandarin Lime", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/IMG_0312.jpeg" },
    { nombre: "Elf Bar BC5000 - Summer Peach Ice", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/IMG_0313.jpeg" }
];

const contenedor = document.getElementById("catalogo-grid");

if (contenedor) {
    productos.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <div class="tarjeta-img-box">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="tarjeta-info">
                <span class="tarjeta-puffs">${producto.puffs}</span>
                <h3>${producto.nombre}</h3>
                <div class="precio">${producto.precio}</div>
                <a href="https://wa.me/${telefonoWhatsApp}?text=${encodeURIComponent(
                    `Hola, me interesa pedir el ${producto.nombre} (${producto.precio})`
                )}" target="_blank" rel="noopener noreferrer" class="btn-pedir">
                    Pedir por WhatsApp
                </a>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}
