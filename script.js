const NOMBRE_TIENDA = "TimeStore";
const WHATSAPP_DUEÑO = "573177022952";
const CIUDAD = "Cali, Colombia";

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;

    document.getElementById("carrito").classList.remove("oculto");
    actualizarCarrito();
}

function verImagen(src) {
    document.getElementById("visorImagen").style.display = "flex";
    document.getElementById("imagenGrande").src = src;
}

function cerrarImagen() {
    document.getElementById("visorImagen").style.display = "none";
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarCarrito(nombre, precio) {
    let prod = carrito.find(p => p.nombre === nombre);
    if (prod) prod.cantidad++;
    else carrito.push({nombre, precio, cantidad:1});
    guardarCarrito();
    actualizarCarrito();
}

function actualizarCarrito() {
    let lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";
    total = 0;

    carrito.forEach((item,i) => {
        total += item.precio * item.cantidad;
        lista.innerHTML += `<li>${item.nombre} x${item.cantidad}
        <button onclick="eliminar(${i})">❌</button></li>`;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("contador").innerText = carrito.length;
}

function eliminar(i) {
    carrito.splice(i,1);
    guardarCarrito();
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
}

document.getElementById("btn-carrito").onclick = () =>
    document.getElementById("carrito").classList.remove("oculto");

function cerrarCarrito() {
    document.getElementById("carrito").classList.add("oculto");
}

function filtrarMarca(marca) {
    document.querySelectorAll(".producto").forEach(p => {
        p.style.display = (marca==="Todos"||p.dataset.marca===marca)?"block":"none";
    });
}

function buscar() {
    let t = document.getElementById("buscador").value.toLowerCase();
    document.querySelectorAll(".producto").forEach(p => {
        p.style.display = p.innerText.toLowerCase().includes(t)?"block":"none";
    });
}

function login() {
    let u = document.getElementById("usuario").value;
    if(u){
        alert("Bienvenido a " + NOMBRE_TIENDA + ", " + u);
        document.querySelector(".login").style.display="none";
    }
}

function pagar() {
    let metodo = document.querySelector('input[name="pago"]:checked');
    if (!metodo || carrito.length===0) return alert("Completa el pedido");

    let mensaje = `🛒 *NUEVO PEDIDO*%0A🏪 *${NOMBRE_TIENDA}*%0A📍 ${CIUDAD}%0A%0A`;
    carrito.forEach(p=>{
        mensaje += `- ${p.nombre} x${p.cantidad} = $${p.precio*p.cantidad}%0A`;
    });
    mensaje += `%0A💰 Total: $${total} COP`;
    mensaje += `%0A💳 Pago: ${metodo.value}`;

    window.open(`https://wa.me/${WHATSAPP_DUEÑO}?text=${mensaje}`,"_blank");
    vaciarCarrito();
}

function modoOscuro() {
    document.body.classList.toggle("dark");
}



actualizarCarrito();
