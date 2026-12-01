# Arquitectura de información y flujos de contacto

## Mapa del sitio

![Mapa del sitio](diagramas/mapa.png)

| Página | Pregunta del visitante que responde | Contenido, en orden de prioridad | Llamado a la acción principal |
|---|---|---|---|
| **Inicio** | ¿Qué hacen y por qué confiar en ellos? | Especialidad · Dónde instalamos (4 servicios) · Por qué elegirnos · Nuestros trabajos | Pedir cotización / Llamar |
| **Sobre nosotros** | ¿Quiénes son? | Presentación · Misión y visión · Cómo trabajamos | Hablemos de tu proyecto |
| **Servicios** | ¿Hacen el trabajo que necesito? | Baños · Cocinas · Pisos interiores · Pisos exteriores · Terminaciones · Proceso de 4 pasos | Pedir cotización |
| **Proyectos** | ¿Cómo quedan sus trabajos? | Filtros por tipo · Galería de obras · Visor de fotos | Pedir cotización |
| **Constructoras** | ¿Pueden instalar en mi obra como subcontrato? | Qué ofrecemos · Obras terminadas y en curso · Formulario de cotización B2B | Enviar por WhatsApp / correo |
| **Contacto** | ¿Cómo los contacto? | Teléfono, correo, oficina y cobertura · Formulario de cotización | Enviar por WhatsApp / correo |
| **Trabaja con nosotros** | ¿Puedo trabajar con ellos como maestro ceramista? | Qué valoramos · Formulario de postulación | Enviar por WhatsApp / correo |

**Navegación:** el menú principal tiene un solo nivel, con 6 páginas y el botón "Llámanos". Trabaja con nosotros se enlaza desde el pie. Así cualquier página queda a un clic desde cualquier otra. El orden del menú sigue el recorrido natural de un cliente: conocer → servicios → ver trabajos → contactar. En celulares y tabletas (hasta 960 px de ancho) el menú es desplegable.

**Decisión de navegación para los nuevos públicos:**

- **Constructoras va en el menú**, entre Proyectos y Contacto, porque es un público que cotiza (OBJ-5): llega a su página después de ver los trabajos y antes de contactar.
- **Trabaja con nosotros va en el pie de todas las páginas y como enlace en Inicio** (sección "Por qué trabajar con nosotros"). Quien postula no es cliente (OBJ-6): en el menú competiría con los enlaces para cotizar, y un séptimo ítem lo recargaría. El enlace en Inicio le da visibilidad sin restar peso a "Pedir cotización".

**Decisión de priorización (con el supervisor):** había más información de la que conviene mostrar en la portada. Se dejó solo lo que un cliente necesita para decidir si cotiza. Misión, visión y el detalle de cada servicio quedaron en páginas internas.

## Flujos de contacto

![Flujos de contacto](diagramas/flujos.png)

El sitio ofrece tres caminos según la urgencia del cliente:

| Camino | Pasos desde cualquier página | Cuándo lo usa el cliente |
|---|---|---|
| Llamar | 1 (botón flotante en celular; botón "Llámanos" o el número) | Quiere hablar ahora |
| WhatsApp directo | 1 (botón flotante) | Prefiere escribir y enviar fotos de su espacio |
| Formulario de cotización | 3 (Pedir cotización, o el botón flotante Cotizar en celular → completar → enviar) | Quiere dejar los detalles ordenados. Elige recibir la respuesta por WhatsApp o por correo |

Además, cada público nuevo tiene su propio flujo:

| Flujo | Quién lo usa | Pasos | Datos obligatorios | Resultado |
|---|---|---|---|---|
| Cotización constructora | Jefe o administrador de obra | 3 (Constructoras en el menú → completar → enviar) | Empresa, nombre de contacto y detalle | WhatsApp, o correo con asunto "Cotización constructora: \<empresa\>", con los datos de la obra |
| Postulación ceramista | Maestro ceramista que busca trabajo | 3 (Trabaja con nosotros en el pie o en Inicio → completar → enviar) | Nombre y teléfono | WhatsApp, o correo con asunto "Postulación ceramista: \<nombre\>", con las especialidades marcadas como lista |

Los formularios no guardan datos en ningún servidor: arman el mensaje y lo abren en WhatsApp o en la app de correo de quien escribe. Así se evita manejar datos personales y no hace falta un backend (ver RNF-07 en `01-requerimientos.md`).

## Ajustes por revisión del supervisor (semana 7)

Al revisar el sitio en su celular, el supervisor comentó: "está bonito, pero en el celular aburre scrollear tanto, y un cliente no querría tocar tantos botones". Los cambios se aplican solo hasta 600 px de ancho; a 1366 px las 8 páginas quedaron idénticas, comparadas píxel a píxel.

**Altura de página en celular** (390 × 844, `document.body.scrollHeight`, en px):

| Página | Antes | Después | Reducción |
|---|---|---|---|
| Inicio | 5.361 | 2.920 | −46 % |
| Sobre nosotros | 3.778 | 2.748 | −27 % |
| Servicios | 5.003 | 3.032 | −39 % |
| Proyectos | 5.340 | 1.888 | −65 % |
| Constructoras | 5.158 | 3.607 | −30 % |
| Contacto | 2.875 | 2.133 | −26 % |
| Trabaja con nosotros | 3.956 | 3.126 | −21 % |
| Página 404 | 844 | 844 | 0 % |
| **Total** | **32.315** | **20.298** | **−37 %** |

**Desde Inicio hasta WhatsApp con una cotización** (no cuenta las teclas al escribir):

| Camino | Antes | Después | Diferencia |
|---|---|---|---|
| WhatsApp con el mensaje de cotización ya escrito | 4 toques (solo por el formulario; el botón flotante abría un chat vacío) | 1 toque (botón flotante de WhatsApp) | −75 % |
| Formulario completo (abrir, nombre, mensaje, enviar) | 4 toques | 4 toques | 0 % |
| Desplazamiento hasta el formulario, al abrir Contacto | 1.014 px | 0 px (Cotizar abre en el formulario) | −100 % |

El formulario conserva sus 4 toques porque se mantienen los dos datos obligatorios; lo que se eliminó es el desplazamiento.

| Cambio | Por qué |
|---|---|
| Tres botones flotantes redondos, abajo a la derecha: Llamar, Cotizar y WhatsApp (reemplazan a una primera versión con barra fija) | Las acciones quedan a un toque sin reservar una franja de la pantalla. En Constructoras, Cotizar baja a su propio formulario; en Trabaja con nosotros, el botón es Postular. Se ocultan con el visor abierto y cuando un formulario pasa por debajo, para no tapar sus campos ni botones |
| Se quita la banda "Cuéntanos tu proyecto" | Su único botón repetía Cotizar, que ahora es un botón flotante |
| Inicio: portada compacta, servicios en 2 columnas, razones compactas y trabajos en carrusel | Conserva todos los textos y fotos |
| Proyectos: 2 columnas y filtros en una fila deslizable | El detalle de cada foto se lee en el visor |
| Servicios: foto más baja y lista compacta, sin `<details>` | Plegar el contenido agregaría toques |
| Constructoras y Trabaja con nosotros: "Cotizar ahora" y "Postular" arriba | El formulario queda a un toque |

Los diagramas fuente están en `diagramas/*.mmd` (Mermaid). Para regenerarlos se usa `npx -y @mermaid-js/mermaid-cli -i mapa.mmd -o mapa.png -b white -s 2`.
