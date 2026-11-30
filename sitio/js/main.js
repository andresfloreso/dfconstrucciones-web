// Número de contacto en formato internacional, sin "+" ni espacios
const WHATSAPP = "56945790412";

// Menú móvil
const botonMenu = document.querySelector(".menu-boton");
const nav = document.querySelector(".nav");

if (botonMenu && nav) {
  botonMenu.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
}

// Formulario de contacto: arma el mensaje y abre WhatsApp
const formulario = document.querySelector("#form-contacto");

if (formulario) {
  const error = formulario.querySelector(".formulario__error");

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = formulario.nombre.value.trim();
    const telefono = formulario.telefono.value.trim();
    const servicio = formulario.servicio.value;
    const mensaje = formulario.mensaje.value.trim();

    if (!nombre || !mensaje) {
      error.textContent = "Completa tu nombre y cuéntanos qué necesitas.";
      return;
    }
    error.textContent = "";

    const texto = [
      "Hola, quiero cotizar un trabajo con DF Construcciones SPA.",
      `Nombre: ${nombre}`,
      telefono ? `Teléfono: ${telefono}` : null,
      `Servicio: ${servicio}`,
      `Detalle: ${mensaje}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });
}
