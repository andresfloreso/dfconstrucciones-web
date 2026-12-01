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
    boton.addEventListener("click", () => {
      aplicarFiltro(boton.dataset.filtro, boton);
      // en celular los filtros se deslizan: deja a la vista el elegido
      boton.scrollIntoView({ block: "nearest", inline: "center" });
    });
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
    // en celular la galería muestra solo el título; el detalle se lee aquí
    const detalle = titulo?.querySelector("span");
    if (detalle) {
      const linea = document.createElement("span");
      linea.className = "visor__detalle";
      linea.textContent = detalle.textContent;
      textoVisor.append(linea);
    }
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

/* ---------- Carrusel (solo celular): se puede recorrer con el teclado ---------- */
document.querySelectorAll("[data-carrusel]").forEach((carrusel) => {
  const actualizar = () => {
    if (carrusel.scrollWidth > carrusel.clientWidth) {
      carrusel.tabIndex = 0;
      carrusel.setAttribute("role", "region");
      carrusel.setAttribute("aria-label", `${carrusel.dataset.carrusel}, desliza para ver más`);
    } else {
      ["tabindex", "role", "aria-label"].forEach((a) => carrusel.removeAttribute(a));
    }
  };
  new ResizeObserver(actualizar).observe(carrusel);
});

/* ---------- Botones flotantes (solo celular): se ocultan cuando un formulario pasa por debajo ---------- */
const flotantes = document.querySelector(".flotantes");
const formularioPagina = document.querySelector(".formulario");

if (flotantes && formularioPagina) {
  new IntersectionObserver(
    ([entrada]) => flotantes.classList.toggle("flotantes--ocultos", entrada.isIntersecting),
    { rootMargin: "-65% 0px 0px 0px" }, // solo cuenta el tercio inferior de la pantalla
  ).observe(formularioPagina);
}

/* ---------- Formularios de cotización y postulación: WhatsApp o correo ---------- */
// Cada formulario define sus textos; "campos" es [name, etiqueta] en el orden del mensaje.
// Los obligatorios son los que llevan "required" en el HTML y los vacíos no se envían.
const FORMULARIOS = {
  "form-contacto": {
    saludo: "Hola, quiero cotizar un trabajo con DF Construcciones SPA.",
    error: "Completa tu nombre y cuéntanos qué necesitas.",
    campos: [
      ["nombre", "Nombre"],
      ["telefono", "Teléfono"],
      ["comuna", "Comuna"],
      ["servicio", "Servicio"],
      ["mensaje", "Detalle"],
    ],
    asunto: (datos) => `Cotización: ${datos.servicio} — ${datos.nombre}`,
  },
  "form-constructora": {
    saludo: "Hola, represento a una empresa constructora y quiero cotizar una instalación con DF Construcciones SPA.",
    error: "Complete la empresa, el nombre de contacto y el detalle de la obra.",
    campos: [
      ["empresa", "Empresa"],
      ["contacto", "Contacto"],
      ["telefono", "Teléfono"],
      ["comuna", "Comuna de la obra"],
      ["tipoObra", "Tipo de obra"],
      ["metros", "m² aproximados"],
      ["inicio", "Fecha estimada de inicio"],
      ["detalle", "Detalle"],
    ],
    asunto: (datos) => `Cotización constructora: ${datos.empresa}`,
  },
  "form-postulacion": {
    saludo: "Hola, quiero postular como maestro ceramista en DF Construcciones SPA.",
    error: "Completa tu nombre y tu teléfono.",
    campos: [
      ["nombre", "Nombre"],
      ["telefono", "Teléfono"],
      ["comuna", "Comuna"],
      ["experiencia", "Años de experiencia"],
      ["especialidad[]", "Especialidad"],
      ["herramientas", "Herramientas propias"],
      ["mensaje", "Mensaje"],
    ],
    asunto: (datos) => `Postulación ceramista: ${datos.nombre}`,
  },
};

// Valor listo para el mensaje: las casillas marcadas se unen en una lista
// y las fechas pasan de aaaa-mm-dd a dd-mm-aaaa
const valorCampo = (formulario, name) => {
  const valor = new FormData(formulario)
    .getAll(name)
    .map((v) => v.trim())
    .filter(Boolean)
    .join(", ");
  return formulario.elements[name].type === "date" ? valor.split("-").reverse().join("-") : valor;
};

const activarFormulario = (formulario, config) => {
  const error = formulario.querySelector(".formulario__error");
  const obligatorios = [...formulario.querySelectorAll("[required]")];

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
      error.textContent = config.error;
      faltantes[0].focus();
      return;
    }
    error.textContent = "";

    const datos = {};
    const lineas = [config.saludo];
    config.campos.forEach(([name, etiqueta]) => {
      datos[name] = valorCampo(formulario, name);
      if (datos[name]) lineas.push(`${etiqueta}: ${datos[name]}`);
    });

    const texto = encodeURIComponent(lineas.join("\n"));
    const canal = e.submitter?.value || "whatsapp";

    if (canal === "correo") {
      window.location.href = `mailto:${CORREO}?subject=${encodeURIComponent(config.asunto(datos))}&body=${texto}`;
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, "_blank", "noopener");
    }
  });
};

Object.entries(FORMULARIOS).forEach(([id, config]) => {
  const formulario = document.getElementById(id);
  if (formulario) activarFormulario(formulario, config);
});
