# Sitio web DF Construcciones SPA

Sitio web corporativo de **DF Construcciones SPA**, empresa de instalación de cerámicas y porcelanatos de la Región Metropolitana.
Desarrollado por Andrés Flores Oporto en el Departamento de Desarrollo Tecnológico, como parte de su práctica profesional (Analista Programador, Duoc UC).

## Qué incluye

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `sitio/index.html` | Portada, servicios, razones para elegir la empresa, muestra de proyectos |
| Sobre nosotros | `sitio/nosotros.html` | Presentación, misión, visión y forma de trabajo |
| Servicios | `sitio/servicios.html` | Baños, cocinas, pisos interiores y exteriores, terminaciones y proceso de trabajo |
| Proyectos | `sitio/proyectos.html` | Galería con filtros por categoría y visor de fotos |
| Para constructoras | `sitio/constructoras.html` | Subcontrato de instalación, fotos de obras y formulario de cotización B2B (envío por WhatsApp o correo) |
| Contacto | `sitio/contacto.html` | Teléfono, correo, oficina y formulario de cotización (envío por WhatsApp o correo) |
| Trabaja con nosotros | `sitio/trabaja-con-nosotros.html` | Formulario de postulación para maestros ceramistas (envío por WhatsApp o correo); enlazada desde el pie e Inicio |
| Error 404 | `sitio/404.html` | Página para direcciones inexistentes |

Características técnicas:

- **HTML, CSS y JavaScript puros**, sin frameworks. Cada página es su propio archivo HTML.
- **Responsivo y mobile first**: probado en 390 px (celular), tablet y 1366 px (escritorio).
- **Imágenes optimizadas**: el build genera WebP en varios anchos (`srcset`) con JPG de respaldo y carga diferida (`loading="lazy"`).
- **SEO**: `title` y `description` por página, URL canónica, Open Graph (vista previa en WhatsApp y redes), `sitemap.xml`, `robots.txt` y datos estructurados `HomeAndConstructionBusiness` (schema.org) para búsquedas locales.
- **Accesibilidad**: contraste AA, enlace para saltar al contenido, navegación por teclado, estados `aria` en menú, filtros, visor y formulario.
- **Despliegue continuo**: cada cambio en la rama `main` se valida, se construye y se publica en GitHub Pages con HTTPS.

## Estructura

```
├── sitio/                 ← código fuente del sitio (lo que se edita)
│   ├── *.html
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── fotos/         ← fotos de proyectos (originales; el build las optimiza)
│       ├── logo.png / logo.webp
│       └── og-imagen.jpg, favicon, apple-touch-icon
├── scripts/
│   ├── build.mjs          ← genera dist/ (WebP, sitemap, robots, URL pública)
│   └── preview.mjs        ← servidor local para revisar dist/
├── docs/                  ← manual, QA, pruebas de usabilidad, informes Lighthouse, capturas
├── recursos/              ← logo original en alta resolución
└── .github/workflows/deploy.yml  ← despliegue automático
```

`dist/` se genera con el build y no se versiona.

## Uso local

Requisitos: Node.js 20 o superior.

```bash
npm install        # una sola vez
npm run validar    # valida el HTML de sitio/
npm run dev        # construye y abre http://localhost:8080
```

También se puede abrir `sitio/index.html` directamente en el navegador para revisar contenido (sin las imágenes optimizadas ni el sitemap).

## Publicación (GitHub Pages)

1. Crear un repositorio en GitHub y subir este proyecto a la rama `main`.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `git push` a `main` ejecuta `.github/workflows/deploy.yml`: valida el HTML, construye `dist/` y publica. La URL aparece en la pestaña **Actions** y en **Settings → Pages** (por defecto `https://<usuario>.github.io/<repositorio>/`, con HTTPS).

### Dominio propio (opcional)

1. Comprar el dominio (por ejemplo, un `.cl` en NIC Chile).
2. En el proveedor DNS crear un registro `CNAME` de `www` apuntando a `<usuario>.github.io`.
3. En GitHub, **Settings → Secrets and variables → Actions → Variables**, crear:
   - `DOMINIO` = `www.midominio.cl`
   - `SITE_URL` = `https://www.midominio.cl`
4. En **Settings → Pages**, escribir el dominio y activar **Enforce HTTPS**.
5. Volver a ejecutar el workflow (pestaña Actions → *Publicar sitio* → *Run workflow*).

## Mantenimiento

- **Agregar fotos de obras**: ver [`docs/manual-galeria.md`](docs/manual-galeria.md).
- **Cambiar teléfono o correo**: buscar y reemplazar `56945790412` / `+56&nbsp;9&nbsp;4579&nbsp;0412` y el correo en todos los `.html` y en `sitio/js/main.js` (constantes `WHATSAPP` y `CORREO`).
- **Colores y tipografías**: variables al inicio de `sitio/css/styles.css` (`--carbon`, `--naranja`, `--naranja-fuerte`, etc.). `--naranja-fuerte` es el naranja que cumple contraste con texto blanco; usarlo en botones.
- **Calidad**: antes de entregar cambios, seguir [`docs/checklist-qa.md`](docs/checklist-qa.md).

## Documentación

| Documento | Para qué |
|---|---|
| [`docs/01-requerimientos.md`](docs/01-requerimientos.md) | Requerimientos funcionales y no funcionales priorizados (semana 1) |
| [`docs/02-arquitectura-informacion.md`](docs/02-arquitectura-informacion.md) | Mapa del sitio y flujos de contacto (semana 2) |
| [`docs/wireframes/`](docs/wireframes/README.md) | Wireframes de baja fidelidad en escritorio y celular (semana 2) |
| [`docs/04-guia-estilo.md`](docs/04-guia-estilo.md) | Identidad visual: paleta, tipografías, motivo de juntas y componentes (semana 3) |
| [`docs/capturas/`](docs/capturas/) | Prototipo de alta fidelidad: capturas del sitio en escritorio y celular |
| [`docs/plantilla-acta-reunion.md`](docs/plantilla-acta-reunion.md) | Plantilla para las actas de reunión con el supervisor |
| [`docs/manual-galeria.md`](docs/manual-galeria.md) | Manual breve para agregar fotos de proyectos (supervisor) |
| [`docs/checklist-qa.md`](docs/checklist-qa.md) | Lista de verificación de calidad antes de cada entrega |
| [`docs/pruebas-usabilidad.md`](docs/pruebas-usabilidad.md) | Pauta y registro de pruebas de usabilidad con usuarios |
| [`docs/lighthouse/resumen.md`](docs/lighthouse/resumen.md) | Resultados de Google Lighthouse antes y después de la optimización |
| [`docs/mejoras-futuras.md`](docs/mejoras-futuras.md) | Propuestas de mejora posteriores a la práctica |
