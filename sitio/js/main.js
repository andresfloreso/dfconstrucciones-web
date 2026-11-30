// DF Construcciones SPA — interacción del sitio (sin dependencias)

// Datos de contacto (número en formato internacional, sin "+" ni espacios)
const WHATSAPP = "56945790412";
const CORREO = "ceramicas.domingo.flores@gmail.com";

/* ---------- Año del pie de página ---------- */
document.querySelectorAll("[data-anio]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

/* ---------- Menú móvil ---------- */
const botonMenu = document.querySelector(".menu-boton");
const nav = document.querySelector(".nav");

if (botonMenu && nav) {
  const cerrarMenu = () => {
    nav.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
  };

  botonMenu.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("abierto")) {
      cerrarMenu();
      botonMenu.focus();
    }
  });
}

/* ---------- Proyectos: filtros por categoría ---------- */
const galeria = document.querySelector("[data-galeria]");
const filtros = document.querySelectorAll(".filtro");
const estado = document.querySelector("[data-estado]");

if (galeria && filtros.length) {
  const items = [...galeria.querySelectorAll(".galeria__item")];

  const aplicarFiltro = (filtro, boton) => {
    filtros.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
    let visibles = 0;
    items.forEach((item) => {
      const mostrar = filtro === "todos" || item.dataset.categoria === filtro;
      item.hidden = !mostrar;
      if (mostrar) visibles++;
    });
    if (estado) {
      estado.textContent = `${visibles} ${visibles === 1 ? "proyecto" : "proyectos"}: ${boton.textContent.toLowerCase()}`;
    }
  };

  filtros.forEach((boton) => {
    boton.addEventListener("click", () => aplicarFiltro(boton.dataset.filtro, boton));
  });
}

/* ---------- Proyectos: visor de fotos ---------- */
if (galeria && typeof HTMLDialogElement === "function") {
  const visor = document.createElement("dialog");
  visor.className = "visor";
  visor.setAttribute("aria-label", "Foto ampliada");
  visor.innerHTML = `
    <img alt="">
    <div class="visor__pie">
      <p class="visor__texto"></p>
      <div class="visor__botones">
        <button type="button" data-accion="anterior" aria-label="Foto anterior">‹</button>
        <button type="button" data-accion="siguiente" aria-label="Foto siguiente">›</button>
        <button type="button" data-accion="cerrar" aria-label="Cerrar">✕</button>
      </div>
    </div>`;
  document.body.append(visor);

  const imgVisor = visor.querySelector("img");
  const textoVisor = visor.querySelector(".visor__texto");
  let enlaces = [];
  let actual = 0;

  const mostrar = (i) => {
    actual = (i + enlaces.length) % enlaces.length;
    const enlace = enlaces[actual];
    const miniatura = enlace.querySelector("img");
    const titulo = enlace.closest("figure").querySelector("figcaption");
    imgVisor.src = enlace.href;
    imgVisor.alt = miniatura ? miniatura.alt : "";
    textoVisor.textContent = titulo ? titulo.firstChild.textContent.trim() : "";
  };

  galeria.addEventListener("click", (e) => {
    const enlace = e.target.closest(".galeria__enlace");
    if (!enlace) return;
    e.preventDefault();
    // solo navega entre las fotos visibles según el filtro activo
    enlaces = [...galeria.querySelectorAll(".galeria__item:not([hidden]) .galeria__enlace")];
    mostrar(enlaces.indexOf(enlace));
    visor.showModal();
  });

  visor.addEventListener("click", (e) => {
    const accion = e.target.closest("button")?.dataset.accion;
    if (accion === "anterior") mostrar(actual - 1);
    else if (accion === "siguiente") mostrar(actual + 1);
    else if (accion === "cerrar" || e.target === visor) visor.close();
  });

  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
}

/* ---------- Formulario de cotización: WhatsApp o correo ---------- */
const formulario = document.querySelector("#form-contacto");

if (formulario) {
  const error = formulario.querySelector(".formulario__error");
  const obligatorios = [formulario.nombre, formulario.mensaje];

  obligatorios.forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.value.trim()) campo.removeAttribute("aria-invalid");
    });
  });

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const faltantes = obligatorios.filter((campo) => !campo.value.trim());
    obligatorios.forEach((campo) => {
      if (faltantes.includes(campo)) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    });

    if (faltantes.length) {
      error.textContent = "Completa tu nombre y cuéntanos qué necesitas.";
      faltantes[0].focus();
      return;
    }
    error.textContent = "";

    const nombre = formulario.nombre.value.trim();
    const telefono = formulario.telefono.value.trim();
    const comuna = formulario.comuna.value.trim();
    const servicio = formulario.servicio.value;
    const mensaje = formulario.mensaje.value.trim();

    const lineas = [
      "Hola, quiero cotizar un trabajo con DF Construcciones SPA.",
      `Nombre: ${nombre}`,
      telefono ? `Teléfono: ${telefono}` : null,
      comuna ? `Comuna: ${comuna}` : null,
      `Servicio: ${servicio}`,
      `Detalle: ${mensaje}`,
    ].filter(Boolean);

    const canal = e.submitter?.value || "whatsapp";

    if (canal === "correo") {
      const asunto = `Cotización: ${servicio} — ${nombre}`;
      window.location.href =
        `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(lineas.join("\n"))}`;
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`, "_blank", "noopener");
    }
  });
}
