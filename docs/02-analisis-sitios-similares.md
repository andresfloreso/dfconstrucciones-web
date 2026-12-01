# Análisis de sitios similares del rubro

**Proyecto:** Sitio web corporativo DF Construcciones SPA
**Etapa:** Semana 1, levantamiento de requerimientos
**Autor:** Andrés Flores Oporto

## Objetivo

Revisar cómo se presentan en internet otros oferentes de instalación de cerámicas y porcelanatos en Santiago, para identificar buenas prácticas y diferenciar a DF Construcciones.

## Sitios revisados

| # | Sitio | Tipo | Qué ofrece al cliente | Buenas prácticas observadas | Debilidades |
|---|---|---|---|---|---|
| 1 | Sodimac: *Instalación de cerámicas o porcelanatos* (sodimac.cl) | Retail con servicio de instalación | Página por servicio con lo que incluye (retiro del piso existente, materiales básicos de instalación y mano de obra) y preguntas frecuentes. Se contrata con un botón "Solicitar presupuesto" que lleva a una visita de factibilidad | Explica con claridad **qué incluye** el servicio y el **proceso** (visita → instalación) | Servicio genérico, sin fotos de obras reales ni trato directo con el instalador |
| 2 | Easy: *Instalación de cerámica* (easy.cl) | Retail con servicio de instalación | Lista de lo que incluye: preparación de superficies, ajustes de puertas, protección del área y limpieza | Detalla las **terminaciones y la limpieza**, que son preocupaciones típicas del cliente | Igual que el anterior: impersonal, sin portafolio |
| 3 | 2x3.cl, perfiles de instaladores de porcelanato en Santiago | Marketplace de servicios | Perfiles con fotos de trabajos, identidad verificada, reseñas de clientes y pago protegido | **Fotos de trabajos**, **reseñas** y señales de confianza (identidad verificada) | El instalador no controla su marca. Compite en la misma página con otros |
| 4 | Cronoshare: *Enchape de baño en Santiago* (cronoshare.cl) | Marketplace / directorio | Solicitud de cotización gratuita, perfiles y precio referencial por m² | **Cotización simple y sin compromiso**, y transparencia de precios de referencia | El cliente queda expuesto a varios oferentes. Sin identidad propia |
| 5 | Avisos de remodelación de baños y pisos en Yapo (yapo.cl) | Avisos clasificados | Cotización por WhatsApp enviando una foto del baño, comunas atendidas y plazos ("baño en 4 días") | **WhatsApp como canal principal**, **foto del espacio** para cotizar rápido y **comunas** explícitas | Sin sitio propio, imagen poco profesional, sin portafolio ordenado |
| 6 | Ficha de empresa instaladora en el directorio Mercantil (mercantil.com) | Directorio de empresas | Años de experiencia, materiales que instala y formulario de contacto *(pendiente de verificar: la página no se pudo revisar el 30/11/2026)* | Destaca **experiencia** y **materiales** | Ficha genérica de directorio, sin fotos |

## Conclusiones: qué incorporar al sitio

| Hallazgo | Decisión para el sitio de DF Construcciones | Dónde quedó |
|---|---|---|
| Los clientes cotizan sobre todo por WhatsApp y valoran la rapidez | WhatsApp como canal principal: botón flotante en todas las páginas y formulario que arma el mensaje | `js/main.js`, todas las páginas (RF-11, RF-13) |
| El portafolio con fotos reales genera confianza | Página **Proyectos** con fotos reales, filtros y visor ampliado | `proyectos.html` (RF-07, RF-08, RF-09) |
| El retail explica el proceso y lo que incluye el servicio | Sección **"Terminaciones y remodelaciones"** con el proceso en 4 pasos (cotización, planificación, ejecución, entrega) | `servicios.html` (RF-05) |
| Las comunas y la cobertura son relevantes para el cliente | Cobertura **Región Metropolitana** en Contacto, pie de página y datos estructurados | `contacto.html`, JSON-LD (RF-12, RNF-06) |
| Los marketplaces muestran señales de confianza | Dirección de oficina, RUT de empresa formal (SPA), misión y visión. Testimonios quedan como mejora futura | `nosotros.html`, `docs/mejoras-futuras.md` |
| La mayoría de los oferentes no tiene sitio propio | **Diferenciación**: sitio propio, rápido, con identidad visual basada en el afiche y posicionamiento en buscadores | Todo el sitio (RNF-03, RNF-06, RNF-12) |

## Oportunidades para después de la práctica

- Agregar **testimonios reales** de clientes, con su autorización.
- Agregar **preguntas frecuentes**: plazos típicos, si incluye materiales, qué pasa con el retiro de la cerámica antigua. Las respuestas debe definirlas el supervisor.
- Invitar a **enviar fotos del espacio por WhatsApp** para agilizar la cotización.

## Fuentes

Fuentes 1 a 5 revisadas nuevamente el 30/11/2026. La fuente 6 no se pudo abrir en esa revisión.

- Sodimac: <https://www.sodimac.cl/sodimac-cl/content/instalacion-de-ceramicas-o-porcelanatos>
- Easy: <https://www.easy.cl/inst-ceramica-3010/p>
- 2x3.cl: <https://www.2x3.cl/servicios/instalacion-piso-porcelatano/santiago>
- Cronoshare: <https://www.cronoshare.cl/servicios/enchape-bano/region-metropolitana/santiago>
- Yapo: <https://www.yapo.cl/anuncios-casificados-negocios-servicios-servicios-varios-contratistas-inmobiliarios-constructoras/region-metropolitana>
- Mercantil: <https://mercantil.com/empresa/instalaciones-rivas/santiago/300447979/esp>
