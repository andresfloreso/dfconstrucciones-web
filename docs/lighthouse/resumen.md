# Google Lighthouse: antes y después de la optimización

Mediciones con Lighthouse 13 (Chrome sin interfaz), en perfil **móvil** y **escritorio**, sobre un servidor local. Los informes completos están en `antes/` y `despues/` (archivos `.html`, se abren con el navegador).

- **Antes:** versión inicial del sitio (commit `Versión inicial del sitio`), página "Galería".
- **Después:** sitio construido con `npm run build`, página "Proyectos".

## Puntajes (0–100)

| Página | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|---|
| Inicio | Móvil | 100 → **100** | 96 → **100** | 96 → **100** | 100 → **100** |
| Inicio | Escritorio | 100 → **100** | 96 → **100** | 96 → **100** | 100 → **100** |
| Galería → Proyectos | Móvil | 98 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| Galería → Proyectos | Escritorio | 100 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| Contacto | Móvil | 100 → **100** | 96 → **100** | 96 → **100** | 100 → **100** |
| Contacto | Escritorio | 100 → **100** | 96 → **100** | 96 → **100** | 100 → **100** |

## Peso total transferido por página

| Página | Antes | Después | Reducción |
|---|---|---|---|
| Inicio | 275 KB | 125 KB | −55 % |
| Galería → Proyectos | 291 KB | 133 KB | −55 % |
| Contacto | 174 KB | 68 KB | −61 % |

## Problemas detectados y corregidos

| Problema (antes) | Categoría | Corrección |
|---|---|---|
| Botones naranjos con texto blanco con contraste 3,06:1 (mínimo AA: 4,5:1) | Accesibilidad | Nuevo color `--naranja-fuerte` (#b84a0a), contraste 5,22:1 |
| Error 404 en la consola por falta de `favicon.ico` | Buenas prácticas | Favicon `.ico` y PNG, ícono para iPhone |
| Logo PNG de 500×500 px (152 KB) mostrado a 64 px | Rendimiento | Logo de 240 px en WebP (18 KB) con PNG de respaldo |
| Fotos JPG sin optimizar | Rendimiento | WebP con `srcset`, JPG progresivo de respaldo y `width`/`height` para evitar saltos de diseño |
| Sin URL canónica, Open Graph, sitemap, robots ni datos estructurados | SEO (no medido por Lighthouse) | Agregados en todas las páginas y en el build |

## Notas

- Lighthouse ya daba 100 en SEO antes porque solo revisa lo básico (título, descripción, enlaces rastreables). Open Graph, sitemap y datos estructurados no suben ese puntaje, pero sí la visibilidad real: vista previa al compartir por WhatsApp e indexación en Google y Google Maps.
- Las mediciones locales no simulan la latencia real de internet. Conviene repetirlas sobre la URL publicada con [PageSpeed Insights](https://pagespeed.web.dev/) y adjuntar ese resultado como evidencia final.
