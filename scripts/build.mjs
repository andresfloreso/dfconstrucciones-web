// Construye el sitio publicable en dist/ a partir de sitio/.
//
//  - Reemplaza {{SITE_URL}} por la URL pública (variable de entorno SITE_URL).
//  - Optimiza cada foto de sitio/img/fotos/ a WebP en varios anchos + JPG de respaldo,
//    y convierte cada <img src="img/fotos/..."> en un <picture> con srcset.
//  - Genera sitemap.xml y robots.txt.
//
// Uso:  SITE_URL=https://www.ejemplo.cl npm run build

import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGEN = path.join(RAIZ, "sitio");
const DESTINO = path.join(RAIZ, "dist");
const SITE_URL = (process.env.SITE_URL || "http://localhost:8080").replace(/\/+$/, "");

const ANCHOS = [480, 960, 1600]; // anchos máximos generados (nunca se agranda una foto)
const CALIDAD_WEBP = 78;
const CALIDAD_JPG = 80;

const fotos = new Map(); // nombre -> { ancho, alto, variantes: [{ archivo, ancho }], grande }

async function procesarFoto(archivo) {
  if (fotos.has(archivo)) return fotos.get(archivo);

  const entrada = path.join(ORIGEN, "img", "fotos", archivo);
  const base = archivo.replace(/\.(jpe?g|png)$/i, "");
  const meta = await sharp(entrada).rotate().metadata();
  const anchoOriginal = meta.autoOrient?.width ?? meta.width;
  const altoOriginal = meta.autoOrient?.height ?? meta.height;

  const anchos = [...new Set(ANCHOS.map((a) => Math.min(a, anchoOriginal)))];
  const variantes = [];
  for (const ancho of anchos) {
    const salida = `${base}-${ancho}.webp`;
    await sharp(entrada)
      .rotate()
      .resize({ width: ancho, withoutEnlargement: true })
      .webp({ quality: CALIDAD_WEBP })
      .toFile(path.join(DESTINO, "img", "fotos", salida));
    variantes.push({ archivo: salida, ancho });
  }

  // JPG de respaldo (navegadores sin WebP) con el mismo nombre que el original
  const anchoJpg = Math.min(1600, anchoOriginal);
  await sharp(entrada)
    .rotate()
    .resize({ width: anchoJpg, withoutEnlargement: true })
    .jpeg({ quality: CALIDAD_JPG, mozjpeg: true, progressive: true })
    .toFile(path.join(DESTINO, "img", "fotos", `${base}.jpg`));

  const altoJpg = Math.round((altoOriginal * anchoJpg) / anchoOriginal);
  const info = { ancho: anchoJpg, alto: altoJpg, variantes, grande: variantes.at(-1).archivo };
  fotos.set(archivo, info);
  return info;
}

async function transformarHtml(html) {
  html = html.replaceAll("{{SITE_URL}}", SITE_URL);

  // <img src="img/fotos/x.jpg" ...>  ->  <picture><source type="image/webp" ...><img ...></picture>
  const reImg = /<img\b([^>]*?)\bsrc="img\/fotos\/([^"]+\.(?:jpe?g|png))"([^>]*)>/gi;
  const coincidencias = [...html.matchAll(reImg)];
  for (const m of coincidencias) {
    const [etiqueta, antes, archivo, despues] = m;
    const info = await procesarFoto(archivo);
    let atributos = `${antes} ${despues}`;
    const sizes = (atributos.match(/\bdata-sizes="([^"]*)"/) || [])[1] || "100vw";
    atributos = atributos
      .replace(/\s*\bdata-sizes="[^"]*"/, "")
      .replace(/\s*\bwidth="\d+"/, "")
      .replace(/\s*\bheight="\d+"/, "")
      .replace(/\s+/g, " ")
      .trim();
    const srcset = info.variantes.map((v) => `img/fotos/${v.archivo} ${v.ancho}w`).join(", ");
    const jpg = archivo.replace(/\.(jpe?g|png)$/i, ".jpg");
    const nueva =
      `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}">` +
      `<img src="img/fotos/${jpg}" ${atributos} width="${info.ancho}" height="${info.alto}"></picture>`;
    html = html.replace(etiqueta, nueva);
  }

  // los enlaces del visor apuntan a la versión WebP más grande
  const reEnlace = /href="img\/fotos\/([^"]+\.(?:jpe?g|png))"/gi;
  for (const m of [...html.matchAll(reEnlace)]) {
    const info = await procesarFoto(m[1]);
    html = html.replace(m[0], `href="img/fotos/${info.grande}"`);
  }

  return html;
}

async function main() {
  await rm(DESTINO, { recursive: true, force: true });
  await mkdir(DESTINO, { recursive: true });

  // copia todo excepto las fotos originales (se regeneran optimizadas)
  await cp(ORIGEN, DESTINO, {
    recursive: true,
    filter: (src) => !src.startsWith(path.join(ORIGEN, "img", "fotos") + path.sep),
  });
  await mkdir(path.join(DESTINO, "img", "fotos"), { recursive: true });

  const paginas = (await readdir(ORIGEN)).filter((f) => f.endsWith(".html")).sort();
  for (const pagina of paginas) {
    const html = await readFile(path.join(ORIGEN, pagina), "utf8");
    await writeFile(path.join(DESTINO, pagina), await transformarHtml(html));
  }

  // fotos que no aparecen en ninguna página también se optimizan (quedan listas para usar)
  for (const archivo of await readdir(path.join(ORIGEN, "img", "fotos"))) {
    if (/\.(jpe?g|png)$/i.test(archivo)) await procesarFoto(archivo);
  }

  const hoy = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .filter((p) => p !== "404.html")
    .map((p) => {
      const loc = p === "index.html" ? `${SITE_URL}/` : `${SITE_URL}/${p}`;
      const prioridad = p === "index.html" ? "1.0" : p === "contacto.html" ? "0.9" : "0.8";
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${hoy}</lastmod>\n    <priority>${prioridad}</priority>\n  </url>`;
    })
    .join("\n");
  await writeFile(
    path.join(DESTINO, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await writeFile(path.join(DESTINO, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  // dominio propio en GitHub Pages (opcional): variable de entorno DOMINIO
  if (process.env.DOMINIO) await writeFile(path.join(DESTINO, "CNAME"), `${process.env.DOMINIO}\n`);

  console.log(`Sitio generado en dist/ (${paginas.length} páginas, ${fotos.size} fotos) para ${SITE_URL}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
