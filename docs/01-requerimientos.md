# Documento de requerimientos — Sitio web DF Construcciones SPA

| | |
|---|---|
| **Proyecto** | Sitio web corporativo DF Construcciones SPA |
| **Área** | Departamento de Desarrollo Tecnológico |
| **Elaborado por** | Andrés Flores Oporto (estudiante en práctica, Analista Programador) |
| **Validado por** | Domingo Antonio Flores Moreno (Contratista, supervisor) |
| **Versión** | 1.2 |
| **Estado** | Pendiente de validación (versión 1.2) _(fecha de validación: ____/____/2026)_ |

## 1. Contexto

DF Construcciones SPA es una empresa de la Región Metropolitana que instala cerámicas, porcelanatos y revestimientos, y realiza terminaciones en obras residenciales y comerciales. Hoy los clientes llegan sobre todo por recomendación y contacto directo. La empresa no tiene presencia digital propia. Las necesidades B2B (empresas constructoras) y de reclutamiento de maestros ceramistas se definieron en las reuniones de las semanas 1 a 3 con el supervisor.

## 2. Objetivos del sitio

| ID | Objetivo |
|---|---|
| OBJ-1 | Dar a conocer los servicios de la empresa a clientes potenciales. |
| OBJ-2 | Mostrar trabajos realizados para generar confianza. |
| OBJ-3 | Facilitar la solicitud de cotización desde el celular, en pocos pasos. |
| OBJ-4 | Mejorar la visibilidad de la empresa en buscadores (SEO local). |
| OBJ-5 | Captar empresas constructoras que subcontratan la instalación de cerámicas y porcelanatos. |
| OBJ-6 | Atraer maestros ceramistas que quieran trabajar bajo el contratista. |

## 3. Usuarios

| Perfil | Necesidad principal | Dispositivo habitual |
|---|---|---|
| Particular que remodela su casa (baño, cocina, terraza) | Saber si la empresa hace el trabajo, ver ejemplos y cotizar | Celular |
| Administrador de oficina o local comercial | Comprobar la seriedad de la empresa y contactarla | Escritorio y celular |
| Cliente recomendado | Confirmar datos de contacto | Celular (llega desde WhatsApp) |
| Empresa constructora (jefe o administrador de obra) | Ver obras terminadas y cotizar la instalación como subcontrato | Escritorio y celular |
| Maestro ceramista que busca trabajo | Saber qué se valora y postular en pocos pasos | Celular |
| Supervisor (contratista) | Agregar fotos de obras sin depender de un programador | Celular o PC |

## 4. Priorización

Se usa el método **MoSCoW**:
- **M (Must):** imprescindible para la entrega.
- **S (Should):** importante, se incluye si no pone en riesgo la entrega.
- **C (Could):** deseable.
- **W (Won't):** fuera del alcance de esta versión.

## 5. Requerimientos funcionales

| ID | Requerimiento | Prioridad | Criterio de aceptación | Implementación |
|---|---|---|---|---|
| RF-01 | El sitio tiene las páginas Inicio, Sobre nosotros, Servicios, Proyectos y Contacto, cada una en su propio archivo HTML. | M | Las 5 páginas existen y son accesibles desde el menú. | `sitio/*.html` |
| RF-02 | Menú de navegación fijo en todas las páginas, con la página actual destacada y botón "Llámanos". | M | El menú aparece en todas las páginas, salvo la 404; `aria-current` marca la actual si está en el menú. | Encabezado de cada página |
| RF-03 | Menú desplegable en celulares. | M | Hasta 960 px de ancho el menú se abre y se cierra con el botón y con la tecla Esc. | `js/main.js` (menú móvil) |
| RF-04 | La portada presenta la especialidad, los servicios, las razones para elegir la empresa y una muestra de trabajos. | M | Las 4 secciones son visibles en Inicio. | `sitio/index.html` |
| RF-05 | La página Servicios detalla baños, cocinas, pisos interiores, pisos exteriores, y terminaciones y remodelaciones. | M | Cada servicio tiene foto, descripción y lista de alcances. | `sitio/servicios.html` |
| RF-06 | Sobre nosotros muestra la presentación, la misión, la visión y la forma de trabajar. | S | Misión y visión coinciden con el plan de trabajo. | `sitio/nosotros.html` |
| RF-07 | Galería de proyectos con fotos reales de obras. | M | Al menos 4 fotos reales de obras. | `sitio/proyectos.html` |
| RF-08 | Filtros de la galería por tipo de trabajo. | S | Cada filtro muestra solo su categoría, y "Todos" las muestra todas. | `js/main.js` (filtros) |
| RF-09 | Visor para ampliar fotos y recorrerlas con flechas o teclado. | C | El visor se abre al pulsar una foto y se cierra con ✕, Esc o clic fuera. | `js/main.js` (visor) |
| RF-10 | Formulario de cotización con nombre, teléfono, comuna, servicio y descripción. | M | Valida nombre y descripción; muestra un error accesible si faltan. | `sitio/contacto.html` |
| RF-11 | El formulario envía la cotización por **WhatsApp** o por **correo**, con el mensaje ya armado. | M | Abre WhatsApp o la app de correo con todos los datos ingresados. | `js/main.js` (formulario) |
| RF-12 | Contacto directo: teléfono que llama al pulsarlo, WhatsApp, correo y dirección de la oficina con enlace a Google Maps. | M | Los enlaces `tel:`, `wa.me`, `mailto:` y Maps funcionan desde el celular. | Contacto y pie de página |
| RF-13 | Acceso a WhatsApp siempre visible: botón flotante en escritorio y barra Llamar · WhatsApp · Cotizar en celular (en todas las páginas, salvo la 404). | S | Sobre 600 px el botón está fijo abajo a la derecha; hasta 600 px la barra está fija abajo y no tapa el contenido. | Final de cada página + CSS |
| RF-14 | Página de error 404 con regreso al inicio. | C | Una dirección inexistente muestra la página 404 con estilos. | `sitio/404.html` |
| RF-15 | El supervisor puede agregar fotos de obras sin programar. | S | Siguiendo el manual, una foto nueva queda publicada sin ayuda. | `docs/manual-galeria.md` + build |
| RF-16 | Página Para constructoras con la oferta de subcontrato, fotos de obras y formulario de cotización B2B que se envía por **WhatsApp** o por **correo**. | M | Es accesible desde el menú; valida empresa, nombre de contacto y detalle; abre WhatsApp o la app de correo con todos los datos ingresados. | `sitio/constructoras.html` + `js/main.js` (formulario) |
| RF-17 | Página Trabaja con nosotros con lo que se valora y formulario de postulación para maestros ceramistas que se envía por **WhatsApp** o por **correo**. | M | Es accesible desde el pie y desde Inicio; valida nombre y teléfono; abre WhatsApp o la app de correo con todos los datos, y las especialidades marcadas llegan como lista. | `sitio/trabaja-con-nosotros.html` + `js/main.js` (formulario) |

## 6. Requerimientos no funcionales

| ID | Tipo | Requerimiento | Prioridad | Criterio de aceptación | Implementación |
|---|---|---|---|---|---|
| RNF-01 | Usabilidad | Diseño responsivo con enfoque *mobile first*. | M | Sin desplazamiento horizontal entre 360 y 1920 px. | `css/styles.css` (media queries) |
| RNF-02 | Usabilidad | Cotizar desde la portada en 3 pasos o menos. | M | Inicio → Pedir cotización → Enviar. | Botones "Pedir cotización" |
| RNF-03 | Rendimiento | Carga rápida en celular. | M | Lighthouse Rendimiento ≥ 90 en móvil. | WebP, `srcset`, carga diferida |
| RNF-04 | Rendimiento | Imágenes optimizadas automáticamente. | M | Fotos servidas en WebP con JPG de respaldo. | `scripts/build.mjs` |
| RNF-05 | Accesibilidad | Cumplir WCAG 2.1 nivel AA en lo básico: contraste, teclado, textos alternativos, etiquetas. | M | Lighthouse Accesibilidad ≥ 95; contraste de botones ≥ 4,5:1. | `--naranja-fuerte`, enlace para saltar al contenido, atributos `aria` |
| RNF-06 | SEO | Metaetiquetas, URL canónica, Open Graph, sitemap, robots y datos estructurados de negocio local. | M | Prueba de resultados enriquecidos de Google sin errores. | Encabezado HTML + build |
| RNF-07 | Seguridad | HTTPS obligatorio; sin datos personales almacenados en el servidor. | M | Candado en el navegador; el formulario no envía datos a un servidor propio. | GitHub Pages + envío por WhatsApp o correo |
| RNF-08 | Mantenibilidad | HTML, CSS y JavaScript sin frameworks; código ordenado y documentado. | M | README técnico; estilos y scripts separados del HTML. | Estructura del repositorio |
| RNF-09 | Mantenibilidad | Control de versiones con Git y commits descriptivos. | M | Historial de commits disponible como evidencia. | Repositorio Git |
| RNF-10 | Despliegue | Publicación automática en la nube al subir cambios. | S | Un `push` a `main` publica el sitio sin pasos manuales. | `.github/workflows/deploy.yml` |
| RNF-11 | Compatibilidad | Funciona en las últimas versiones de Chrome, Edge, Firefox y Safari (iOS). | M | Checklist de QA completo en cada navegador. | `docs/checklist-qa.md` |
| RNF-12 | Identidad | Diseño coherente con el afiche y el logo de la empresa. | M | Paleta y tipografías según la guía de estilo. | `docs/04-guia-estilo.md` |

## 7. Fuera del alcance (W)

- Tienda o pagos en línea.
- Panel de administración con usuario y contraseña.
- Cotizador automático de precios.
- Formulario con base de datos o adjuntos (queda como mejora futura, ver `mejoras-futuras.md`).

## 8. Restricciones y supuestos

- Un solo desarrollador (estudiante en práctica), en teletrabajo de lunes a viernes, entre el 16/10/2026 y el 10/12/2026.
- Hosting sin costo (GitHub Pages). El dominio propio es opcional y lo compra la empresa.
- Las fotos de obras las entregan el supervisor y los maestros instaladores.
- La identidad visual se basa en el afiche y el logo existentes.

## 9. Validación

| Rol | Nombre | Firma | Fecha |
|---|---|---|---|
| Supervisor del centro de práctica | Domingo Antonio Flores Moreno | | |
| Estudiante en práctica | Andrés Antonio Flores Oporto | | |
