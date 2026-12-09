const telefonoWhatsApp = "50584522151";

const productos = [
    // HQD (C$ 750)
    { nombre: "HQD - Black Dragon", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/hqd-black-dragon.jpg" },
    { nombre: "HQD - Kiwi Strawberry", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/hqd-kiwi-strawberry.jpg" },
    { nombre: "HQD - Pink Candy", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/hqd-pink-candy.jpg" },
    { nombre: "HQD - Beach Day", puffs: "9,000 Puffs", precio: "C$ 750", imagen: "img/hqd-beach-day.jpg" },

    // WAKA SMASH (C$ 600)
    { nombre: "Waka Smash - Banana Coconut", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/waka-banana-coconut.jpg" },
    { nombre: "Waka Smash - Strawberry Grape", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/waka-strawberry-grape.jpg" },

    // AIR (C$ 600)
    { nombre: "Air - Mint Green", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-mint-green.jpg" },
    { nombre: "Air - Strawberry Kiwi", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-strawberry-kiwi.jpg" },
    { nombre: "Air - Frosted Berry", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-frosted-berry.jpg" },
    { nombre: "Air - Watermelon Mint", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-watermelon-mint.jpg" },
    { nombre: "Air - White Gummy", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-white-gummy.jpg" },
    { nombre: "Air - Blueberry Lemonade", puffs: "6,000 Puffs", precio: "C$ 600", imagen: "img/air-blueberry-lemonade.jpg" },

    // ELFBAR BC5000 (C$ 500)
    { nombre: "Elf Bar BC5000 - Green Apple", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/elfbar-green-apple.jpg" },
    { nombre: "Elf Bar BC5000 - Mandarin Lime", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/elfbar-mandarin-lime.jpg" },
    { nombre: "Elf Bar BC5000 - Summer Peach Ice", puffs: "5,000 Puffs", precio: "C$ 500", imagen: "img/elfbar-summer-peach-ice.jpg" }
];

// Conexión con el catálogo del HTML
const contenedor = document.getElementById("catalogo-grid");

if (contenedor) {
    productos.forEach((vape) => {
        const mensaje = encodeURIComponent(
            `Hola, me interesa pedir el ${vape.nombre} (${vape.precio})`
        );

        const linkWhatsApp = `https://wa.me/${telefonoWhatsApp}?text=${mensaje}`;

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <div class="tarjeta-img-box">
                <img src="${vape.imagen}" alt="${vape.nombre}">
            </div>

            <div class="tarjeta-info">
                <span class="tarjeta-puffs">${vape.puffs}</span>
                <h3>${vape.nombre}</h3>
                <div class="precio">${vape.precio}</div>

                <a href="${linkWhatsApp}" target="_blank"
                   rel="noopener noreferrer" class="btn-pedir">
                    Pedir por WhatsApp
                </a>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}
