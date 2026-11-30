# Guía de estilo e identidad visual

La identidad del sitio sale del **afiche y el logo de DF Construcciones SPA**: base gris carbón, acentos naranjos, una línea diagonal naranja y una firma manuscrita. El motivo propio del sitio es la **junta entre cerámicas**: los bloques de contenido se separan con una línea pareja, como palmetas recién instaladas. Así el diseño evita verse genérico y se relaciona con el oficio de la empresa.

## Paleta

![Paleta](diagramas/paleta.png)

| Variable CSS | Color | Uso | Regla de contraste |
|---|---|---|---|
| `--carbon` | `#25282c` | Fondos oscuros, títulos y texto | Texto principal (14,8:1 sobre blanco) |
| `--naranja` | `#f26a1b` | Acentos, líneas, títulos **sobre carbón** | No usar con texto blanco pequeño (3,06:1) |
| `--naranja-fuerte` | `#b84a0a` | **Botones con texto blanco**, enlace activo del menú en celular | 5,22:1 con blanco, cumple AA |
| `--hueso` | `#f6f5f2` | Fondo general | — |
| `--piedra` | `#e3e0d9` | Juntas y bordes | — |
| `--gris` | `#666b72` | Texto secundario sobre fondo claro | 5,37:1 sobre blanco |
| `--carbon-2` | `#30343a` | Fondo de las juntas del mosaico | — |

> **Regla clave:** si un fondo naranjo lleva texto blanco de tamaño normal, se usa `--naranja-fuerte`. El naranja del afiche (`--naranja`) queda para líneas, detalles y textos grandes sobre fondo oscuro.

## Tipografía

| Rol | Fuente | Peso | Dónde |
|---|---|---|---|
| Títulos | **Archivo** | 800 | `h1`, `h2`, `h3`, nombre en el pie |
| Texto | **Inter** | 400 / 600 / 700 | Párrafos, menú, botones, formularios |
| Firma | **Kaushan Script** | 400 | "Tus espacios, nuestra especialidad", "¡Haz realidad tus proyectos!" |

- Los tamaños son fluidos con `clamp()`: `h1` va de 2,3 a 4,4 rem según el ancho de pantalla.
- El texto base mide 17 px (1,0625 rem) con interlineado de 1,65, y los párrafos tienen como máximo 62 caracteres de ancho.
- La firma manuscrita se usa como máximo una vez por sección y nunca para información importante.

## Motivo gráfico: juntas y crucetas

![Mosaico con juntas](diagramas/componente-mosaico-juntas.png)

- `--junta: 6px` es el grosor de la separación entre bloques: mosaico de la portada, tarjetas de servicios, valores, pasos y galería.
- En el cruce del mosaico de la portada hay una **cruceta naranja**, como las crucetas plásticas que se usan al instalar cerámica.
- La **diagonal naranja** del afiche se repite en el fondo de la portada (solo en escritorio).
- Los títulos de las fotos tienen un corte en diagonal y un borde superior naranjo.

## Componentes

| Componente | Vista |
|---|---|
| Encabezado con menú y botón "Llámanos" | ![](diagramas/componente-encabezado.png) |
| Botones: principal (naranja fuerte) y de contorno | ![](diagramas/componente-botones.png) |
| Tarjetas de servicio con ícono circular | ![](diagramas/componente-tarjetas.png) |
| Filtros de proyectos (estado activo relleno) | ![](diagramas/componente-filtros.png) |
| Formulario de cotización | ![](diagramas/componente-formulario.png) |

Variantes de botón (`css/styles.css`):

- `.boton`: acción principal. Fondo `--naranja-fuerte`, texto blanco. Al pasar el mouse cambia a carbón.
- `.boton--contorno`: acción secundaria sobre fondo oscuro.
- `.boton--oscuro`: acción secundaria sobre fondo claro.

## Fotografía

- Fotos reales de obras, tomadas de día y con el espacio ordenado: sin herramientas, sin personas y sin reflejos en espejos o vidrios.
- Las fotos horizontales se muestran en 4:3. Las verticales ocupan dos filas en la galería.
- Cada foto lleva un texto alternativo que describe el espacio y el material.

## Prototipo de alta fidelidad

El prototipo aprobado es el propio sitio. Las capturas en escritorio y celular están en [`capturas/`](capturas/), y los wireframes previos en [`wireframes/`](wireframes/).
