# Manual: cómo agregar fotos de proyectos

Este manual permite agregar fotos nuevas a la página **Proyectos** sin conocimientos de programación, directamente desde la página de GitHub. Toma unos 5 minutos por foto.

## Antes de empezar: la foto

- Usa fotos bien iluminadas, tomadas de día y con el espacio ordenado (sin herramientas ni personas reflejadas en espejos o vidrios). Las horizontales se muestran en proporción 4:3 y las verticales ocupan dos filas.
- Tamaño ideal: entre 1600 y 3000 px de ancho. Sirve la foto tal como sale del celular: el sitio la achica y la convierte a WebP automáticamente.
- Nombre del archivo: en minúsculas, sin tildes ni espacios, con guiones. Ejemplos:
  `bano-las-condes-2026.jpg`, `terraza-nunoa.jpg`, `cocina-providencia.jpg`.
- Formatos aceptados: `.jpg`, `.jpeg` o `.png`.

## Paso 1: subir la foto

1. Entra al repositorio en GitHub y abre la carpeta `sitio/img/fotos`.
2. Pulsa **Add file → Upload files** y arrastra la foto.
3. Abajo, en *Commit changes*, escribe un mensaje como `Agregar foto baño Las Condes` y pulsa **Commit changes**.

## Paso 2: agregar la foto a la página

1. Abre el archivo `sitio/proyectos.html` y pulsa el ícono del lápiz (**Edit this file**).
2. Busca la línea que dice `<!-- PROYECTOS:`.
3. Justo debajo de esa línea, pega este bloque y cambia las partes en MAYÚSCULAS:

```html
          <figure class="galeria__item" data-categoria="CATEGORIA">
            <a class="galeria__enlace" href="img/fotos/ARCHIVO.jpg"><img src="img/fotos/ARCHIVO.jpg" alt="DESCRIPCION" data-sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px" loading="lazy" decoding="async"></a>
            <figcaption>TITULO<span>DETALLE</span></figcaption>
          </figure>
```

| Parte | Qué escribir | Ejemplo |
|---|---|---|
| `CATEGORIA` | Una de: `banos`, `cocinas`, `pisos-interiores`, `pisos-exteriores`, `en-obra`, `materiales` | `banos` |
| `ARCHIVO.jpg` | El nombre exacto del archivo subido (aparece **dos veces**) | `bano-las-condes-2026.jpg` |
| `DESCRIPCION` | Qué se ve en la foto, para buscadores y personas con lector de pantalla | `Baño con porcelanato gris 60x120 en muros y piso` |
| `TITULO` | Título corto | `Baño en Las Condes` |
| `DETALLE` | Material o tipo de trabajo | `Porcelanato 60x120` |

Si la foto es **vertical** (tomada con el celular de pie), cambia la primera línea por
`<figure class="galeria__item galeria__item--vertical" data-categoria="CATEGORIA">` para que ocupe dos filas y no se recorte.

4. Pulsa **Commit changes**.

## Paso 3: revisar

1. Ve a la pestaña **Actions** del repositorio. Verás *Publicar sitio* en ejecución (círculo amarillo).
2. Cuando aparezca el visto verde (1 a 2 minutos), abre la página Proyectos y recarga.
3. Si aparece una cruz roja, abre la ejecución: casi siempre es una comilla o un `>` borrado por error en el bloque pegado. Corrígelo y vuelve a guardar. Mientras tanto, el sitio publicado sigue mostrando la versión anterior.

## Quitar una foto

Borra el bloque `<figure ... </figure>` completo de esa foto en `sitio/proyectos.html` y guarda. Opcionalmente, borra también el archivo en `sitio/img/fotos`.

## Cambiar las fotos de Inicio o Servicios

Reemplaza el archivo en `sitio/img/fotos` por uno nuevo **con el mismo nombre** (por ejemplo `banos.jpg`). Todas las páginas que lo usan se actualizan solas.
