# Arquitectura de información y flujos de contacto

## Mapa del sitio

![Mapa del sitio](diagramas/mapa.png)

| Página | Pregunta del cliente que responde | Contenido, en orden de prioridad | Llamado a la acción principal |
|---|---|---|---|
| **Inicio** | ¿Qué hacen y por qué confiar en ellos? | Especialidad · Dónde instalamos (4 servicios) · Por qué elegirnos · Nuestros trabajos | Pedir cotización / Llamar |
| **Sobre nosotros** | ¿Quiénes son? | Presentación · Misión y visión · Cómo trabajamos | Hablemos de tu proyecto |
| **Servicios** | ¿Hacen el trabajo que necesito? | Baños · Cocinas · Pisos interiores · Pisos exteriores · Terminaciones · Proceso de 4 pasos | Pedir cotización |
| **Proyectos** | ¿Cómo quedan sus trabajos? | Filtros por tipo · Galería de obras · Visor de fotos | Pedir cotización |
| **Contacto** | ¿Cómo los contacto? | Teléfono, correo, oficina y cobertura · Formulario de cotización | Enviar por WhatsApp / correo |

**Navegación:** el menú principal tiene un solo nivel, con las 5 páginas y el botón "Llámanos". Así cualquier página queda a un clic desde cualquier otra. El orden del menú sigue el recorrido natural de un cliente: conocer → servicios → ver trabajos → contactar.

**Decisión de priorización (con el supervisor):** había más información de la que conviene mostrar en la portada. Se dejó solo lo que un cliente necesita para decidir si cotiza. Misión, visión y el detalle de cada servicio quedaron en páginas internas.

## Flujos de contacto

![Flujos de contacto](diagramas/flujos.png)

El sitio ofrece tres caminos según la urgencia del cliente:

| Camino | Pasos desde cualquier página | Cuándo lo usa el cliente |
|---|---|---|
| Llamar | 1 (botón "Llámanos" o el número) | Quiere hablar ahora |
| WhatsApp directo | 1 (botón flotante) | Prefiere escribir y enviar fotos de su espacio |
| Formulario de cotización | 3 (Pedir cotización → completar → enviar) | Quiere dejar los detalles ordenados. Elige recibir la respuesta por WhatsApp o por correo |

El formulario no guarda datos en ningún servidor: arma el mensaje y lo abre en WhatsApp o en la app de correo del cliente. Así se evita manejar datos personales y no hace falta un backend (ver RNF-07 en `01-requerimientos.md`).

Los diagramas fuente están en `diagramas/*.mmd` (Mermaid). Para regenerarlos se usa `npx @mermaid-js/mermaid-cli -i mapa.mmd -o mapa.png`.
