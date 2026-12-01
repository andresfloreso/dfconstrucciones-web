# Checklist de QA — Sitio DF Construcciones SPA

Usar antes de cada entrega o cambio importante. Marcar cada punto como ✅ (cumple), ❌ (falla, anotar en el registro de errores) o N/A.

**Versión revisada (commit):** ____________  **Fecha:** ____/____/2026  **Revisó:** ______________________

## 1. Validación automática

- [ ] `npm run validar` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] El workflow *Publicar sitio* aparece en verde en GitHub Actions.
- [ ] Lighthouse móvil (Inicio, Proyectos y Contacto): Rendimiento ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO ≥ 95.

## 2. Contenido

- [ ] El teléfono es correcto en el encabezado, la portada, el contacto y el pie: +56 9 4579 0412.
- [ ] El correo es correcto: ceramicas.domingo.flores@gmail.com.
- [ ] La dirección de la oficina es correcta.
- [ ] No hay faltas de ortografía en títulos ni botones.
- [ ] Todas las fotos tienen una descripción (`alt`) que corresponde a lo que muestran.
- [ ] El año del pie de página corresponde al año actual.

## 3. Navegación

- [ ] Los 6 enlaces del menú llevan a la página correcta, y la página actual queda marcada.
- [ ] El logo lleva al inicio.
- [ ] "Trabaja con nosotros" abre su página desde el pie de todas las páginas y desde Inicio.
- [ ] Todos los botones "Pedir cotización" llevan a Contacto.
- [ ] Una dirección inexistente (p. ej. `/no-existe`) muestra la página 404 con estilos.
- [ ] En celular, el menú se abre y se cierra con el botón y con la tecla Esc.

## 4. Contacto

- [ ] "Llamar" y "Llámanos" abren el marcador del teléfono en el celular.
- [ ] El botón flotante (escritorio) y "WhatsApp" abren un chat con el número correcto.
- [ ] En celular se ven tres botones flotantes (Llamar, Cotizar o Postular, y WhatsApp); se ocultan con el visor abierto y sobre los formularios, y no tapan el texto del pie.
- [ ] En celular, el botón flotante de WhatsApp abre el chat con el mensaje escrito y Cotizar abre en el formulario.
- [ ] Formulario vacío → muestra el mensaje de error y marca los campos obligatorios.
- [ ] "Enviar por WhatsApp" abre WhatsApp con nombre, teléfono, comuna, servicio y detalle.
- [ ] "Enviar por correo" abre la app de correo con el asunto y el cuerpo completos.
- [ ] El enlace de la oficina abre Google Maps.

### Cotización de constructoras (`#form-constructora`)

- [ ] Vacío → muestra el mensaje de error, marca empresa, nombre de contacto y detalle, y no abre nada.
- [ ] Lleno, "Enviar por WhatsApp" → abre WhatsApp con empresa, contacto, teléfono, comuna, tipo de obra, m², fecha de inicio (dd-mm-aaaa) y detalle.
- [ ] Lleno, "Enviar por correo" → abre la app de correo con el asunto "Cotización constructora: \<empresa\>" y los mismos datos.
- [ ] Solo los obligatorios → el mensaje no incluye líneas vacías ni "Seleccione una opción".

### Postulación de ceramistas (`#form-postulacion`)

- [ ] Vacío → muestra el mensaje de error, marca nombre y teléfono, y no abre nada.
- [ ] Lleno, "Enviar por WhatsApp" → abre WhatsApp con nombre, teléfono, comuna, años de experiencia, especialidad, herramientas propias y mensaje.
- [ ] Lleno, "Enviar por correo" → abre la app de correo con el asunto "Postulación ceramista: \<nombre\>" y los mismos datos.
- [ ] Varias casillas marcadas → llegan como lista, p. ej. "Especialidad: Pisos, Gran formato, Piscinas".
- [ ] Ninguna casilla marcada → el mensaje no incluye la línea "Especialidad".
- [ ] Se ve la nota "Te contactaremos por WhatsApp. DF Construcciones nunca pide pagos ni datos bancarios para postular."

## 5. Proyectos

- [ ] Cada filtro muestra solo las fotos de su categoría, y "Todos" las muestra todas.
- [ ] Al pulsar una foto se abre el visor ampliado.
- [ ] En celular, los filtros y el carrusel de Inicio y Constructoras se deslizan con el dedo.
- [ ] En el visor funcionan las flechas ‹ › (y las del teclado), el botón ✕, la tecla Esc y el clic fuera de la foto.

## 6. Dispositivos y navegadores

| Dispositivo / navegador | Inicio | Servicios | Proyectos | Contacto | Constructoras | Trabaja con nosotros | Observaciones |
|---|---|---|---|---|---|---|---|
| Android – Chrome | | | | | | | |
| iPhone – Safari | | | | | | | |
| PC – Chrome | | | | | | | |
| PC – Edge | | | | | | | |
| PC – Firefox | | | | | | | |
| Tablet (vertical) | | | | | | | |

- [ ] No hay desplazamiento horizontal en ningún tamaño de pantalla.
- [ ] El texto se lee sin hacer zoom en el celular.

## 7. Accesibilidad básica

- [ ] Se puede recorrer todo el sitio solo con Tab, y el foco se ve siempre (contorno naranja).
- [ ] El primer Tab muestra "Saltar al contenido".
- [ ] Con zoom al 200 % el contenido no se corta.

## 8. SEO y publicación

- [ ] `/sitemap.xml` y `/robots.txt` cargan y usan la URL pública (no `localhost`).
- [ ] Al compartir el enlace por WhatsApp se ve la imagen de vista previa con el logo.
- [ ] El sitio abre con `https://` y el candado aparece en el navegador.
- [ ] Prueba de resultados enriquecidos de Google (search.google.com/test/rich-results) sin errores en Inicio.

## Registro de errores

| # | Fecha | Página / dispositivo | Descripción | Severidad (alta/media/baja) | Corregido en commit | Verificado |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
