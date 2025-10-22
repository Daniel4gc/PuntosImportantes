const productos = [
    {
        nombre: "iPhone 17 Pro Max",
        descripcion: "Pantalla OLED de 6.9 pulgadas | Chip A18 Bionic",
        precio: "$1,722.17",
        imagen: "img/iphone17.jpg"
    },
    {
        nombre: "Samsung S25 Ultra",
        descripcion: "Resolución de pantalla: 1440 x 3120 píxeles | Cámara 200MP",
        precio: "$3,879.90",
        imagen: "img/s25ultra.jpg"
    },
    {
        nombre: "OPPO A57",
        descripcion: "Pantalla HD+ de 6.56” | Batería 5000mAh | Cámara Dual",
        precio: "$299.99",
        imagen: "img/oppoa57.jpg"
    },
    {
        nombre: "Xiaomi 14 Pro",
        descripcion: "Snapdragon 8 Gen 3 | Cámara Leica | 120Hz AMOLED",
        precio: "$1,099.99",
        imagen: "img/xiaomi14.jpg"
    },
    {
        nombre: "Huawei P70 Pro",
        descripcion: "Cámara cuádruple Ultra Vision | Pantalla LTPO OLED",
        precio: "$1,499.50",
        imagen: "img/huaweiP70.jpg"
    }
];

// Inyectar productos en el HTML
const contenedor = document.getElementById("catalogo");

productos.forEach(prod => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("card");

    tarjeta.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <h2>${prod.nombre}</h2>
        <p>${prod.descripcion}</p>
        <p class="precio">${prod.precio}</p>
        <button class="boton">Comprar</button>
    `;

    contenedor.appendChild(tarjeta);
});