// Genera las páginas de public/ a partir de data/site.mjs. Uso: node scripts/generar.mjs
// Sin dependencias. Las páginas generadas se suben al repositorio (el despliegue no compila nada).
// Regla de seguridad: sin <style>, <script> ni style="" incrustados (la política de contenido de _headers lo bloquea).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITIO, PRODUCTOS, MENU, PILARES, BENEFICIOS, COMPROMISOS, EMPRESA, FAQ_GENERAL, PENDIENTES, SECTORES, CONFIANZA, SEO_PRODUCTO, VERTICE_TIPOS, PAGINAS_WEB } from '../data/site.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(RAIZ, 'public');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escribir = (rel, txt) => { const f = path.join(PUB, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };

/* ---------- tamaño real de los logos (para width/height correctos: sin deformaciones) ---------- */
function dimensiones(rutaWeb) {
  const f = path.join(PUB, rutaWeb);
  if (!fs.existsSync(f)) throw new Error(`Falta el logo ${rutaWeb}`);
  if (f.endsWith('.png')) { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }
  if (f.endsWith('.webp')) { const b = fs.readFileSync(f); const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (t === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; }
  const m = fs.readFileSync(f, 'utf8').match(/viewBox="([\d.\s-]+)"/);
  if (!m) throw new Error(`El SVG ${rutaWeb} no tiene viewBox`);
  const v = m[1].trim().split(/\s+/).map(Number); return [v[2], v[3]];
}
function img(rutaWeb, alto, clase, alt = '', extra = '') {
  const [w, h] = dimensiones(rutaWeb);
  return `<img class="${clase}" src="${rutaWeb}" alt="${esc(alt)}" width="${Math.round((w / h) * alto)}" height="${alto}" ${extra}>`;
}
/* Se dibujan las dos versiones (claro y oscuro). La oculta lleva loading="lazy": el navegador no la descarga mientras no se vea. */
const logoProducto = (p, alto, { lazy = true } = {}) =>
  img(p.logo.color, alto, 'on-light', `${p.nombre} by ISKONEX`, lazy ? 'loading="lazy" decoding="async"' : 'decoding="async"') + img(p.logo.blanco, alto, 'on-dark', '', 'loading="lazy" decoding="async"');
/* Peso visual parejo: los logos más "cuadrados" (CodeKid, RedNexo) se muestran un poco más altos para no verse menores que los alargados. */
const proporcionLogo = (p) => { const [w, h] = dimensiones(p.logo.color); return w / h; };
const altoTarjeta = (p) => (proporcionLogo(p) < 4.5 ? 68 : 54);
const altoHero = (p) => (proporcionLogo(p) < 4.5 ? 88 : 72);
const LOGO_CLARO = '/brand/ISKONEX_horizontal_color.svg', LOGO_OSCURO = '/brand/ISKONEX_horizontal_blanco-fondo-oscuro.svg';
const logoMarca = (alto) => img(LOGO_CLARO, alto, 'on-light', 'ISKONEX') + img(LOGO_OSCURO, alto, 'on-dark', '');

/* ---------- iconos minimalistas (trazo, 24×24) ---------- */
const ICONOS = {
  bombilla: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/>',
  cursor: '<path d="M5 3l14 7-6 2-2 6z"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  espiral: '<path d="M21 12a9 9 0 11-3-6.7"/><path d="M21 4v5h-5"/>',
  llave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  pantalla: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  nube: '<path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.6 1.2A3.4 3.4 0 0117 18z"/>',
  tuerca: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  balanza: '<path d="M12 4v16M6 20h12M5 7h14"/><path d="M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
  manos: '<path d="M7 11V8a2 2 0 014 0v3M11 11V6a2 2 0 014 0v5M15 11V8a2 2 0 014 0v6a7 7 0 01-7 7h-1a6 6 0 01-5-3l-3-5a2 2 0 013-2l2 2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  whatsapp: '<path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 8.5c0 3 2.5 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2-1.4-2.4-2.4l.9-1-1-2z"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  tienda: '<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0M10 20v-5h4v5"/>',
  cama: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 00-3-3h-7v3M7 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>',
  birrete: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  buscar: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  equipo: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0112 0M15 15a5 5 0 016 5"/>',
};
const icono = (n, clase = 'ic') => `<span class="${clase}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n]}</svg></span>`;

/* ---------- piezas comunes ---------- */
function cabecera(activo) {
  const enlaces = MENU.map((m) => `<a href="${m.url}"${m.id === activo ? ' aria-current="page"' : ''}>${esc(m.texto)}</a>`).join('');
  return `<header class="top">
  <div class="wrap">
    <a class="marca" href="/" aria-label="ISKONEX ${esc(SITIO.eslogan)}, inicio">${logoMarca(64)}<span class="eslogan mono">${esc(SITIO.eslogan)}</span></a>
    <div class="barra">
      <nav class="menu" id="menu" aria-label="Principal">${enlaces}<a class="btn primary sm solo-movil" href="/demostracion/">Solicitar demo</a></nav>
      <div class="acciones-top">
        <a class="btn primary sm" href="/demostracion/">Solicitar demo</a>
        <button class="theme" id="tema" type="button" aria-label="Cambiar entre modo claro y oscuro"><svg class="luna" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg><svg class="sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
        <button class="menu-btn" id="mb" type="button" aria-expanded="false" aria-controls="menu">Menú</button>
      </div>
    </div>
  </div>
</header>`;
}

const COLUMNAS_PIE = [
  ['Inicio', [['Presentación principal', '/#inicio'], ['Ecosistema de productos', '/#productos'], ['Beneficios ISKONEX', '/#beneficios'], ['Nuestra filosofía', '/#filosofia'], ['Contacto rápido', '/#contacto-rapido']]],
  ['Soluciones', [...SECTORES.map((x) => [x.nombre, `/soluciones/${x.slug}/`]), ['Diseño de páginas web', '/paginas-web/']]],
  ['Nuestros productos', PRODUCTOS.map((p) => [p.nombre, `/productos/${p.slug}/`])],
  ['Nuestra empresa', [['Quiénes somos', '/empresa/#quienes-somos'], ['Misión y visión', '/empresa/#mision-vision'], ['Política de calidad', '/empresa/#politica-de-calidad'], ['Nuestro compromiso', '/empresa/#compromisos'], ['Nuestro equipo', '/empresa/#equipo', 'equipo']]],
  ['Soporte', [['Centro de ayuda', '/soporte/#centro-de-ayuda', 'centroAyuda'], ['Documentación', '/soporte/#documentacion', 'documentacion'], ['Preguntas frecuentes', '/soporte/#preguntas-frecuentes'], ['Soporte técnico', '/soporte/#soporte-tecnico']]],
  ['Contacto', [['Formulario de contacto', '/contacto/#formulario'], ['Solicitar demostración', '/demostracion/'], ['Redes sociales', '/contacto/#redes-sociales', 'redes']]],
];
function pie() {
  const cols = COLUMNAS_PIE.map(([t, ls]) => `<div class="pie-col"><h2 class="mono">${esc(t)}</h2><ul>${ls.filter(([, , clave]) => !clave || PENDIENTES[clave]).map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul></div>`).join('');
  return `<footer class="pie">
  <div class="wrap">
    <div class="pie-marca">${logoMarca(30)}<p>${esc(SITIO.lema)}</p></div>
    <nav class="mapa" aria-label="Mapa del sitio">${cols}</nav>
    <div class="legal"><span>© ${new Date().getFullYear()} ISKONEX. Todos los derechos reservados.</span><a href="/privacidad.html">Política de privacidad</a><a href="mailto:${SITIO.correo}">${SITIO.correo}</a>${waTexto(`WhatsApp ${esc(WA.usuario)}`)}</div>
  </div>
</footer>
${botonWhatsApp()}`;
}

function pagina({ ruta, titulo, descripcion, activo, cuerpo, og = '/brand/og-iskonex.jpg', extraHead = '', robots = 'index,follow' }) {
  const url = SITIO.url + ruta;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#071226">
<script src="/js/tema.js"></script>
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:site_name" content="ISKONEX">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITIO.url}${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITIO.url}${og}">
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/portal.css">
<link rel="stylesheet" href="/css/efectos.css">${extraHead}
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
${cabecera(activo)}
<main id="contenido">
${cuerpo}
</main>
${pie()}
<script src="/js/site.js"></script>
<script src="/js/efectos.js" defer></script>
</body>
</html>
`;
}

/* Datos estructurados para Google (JSON-LD). Se escapa «<» para que nunca pueda cerrar la etiqueta. */
const ldjson = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const migas = (items) => `<nav class="migas" aria-label="Ruta de navegación"><ol>${items.map(([t, u], i) => `<li>${u ? `<a href="${u}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>
${ldjson({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([t, u], i) => ({ '@type': 'ListItem', position: i + 1, name: t, ...(u ? { item: SITIO.url + u } : {}) })) })}`;
const ORG = { '@type': 'Organization', name: 'ISKONEX', url: SITIO.url, logo: SITIO.url + '/brand/iskonex-horizontal-color.png', email: SITIO.correo };
const CATEGORIA_APP = { vertice: 'BusinessApplication', hotelex: 'BusinessApplication', projex: 'BusinessApplication', teclex: 'EducationalApplication', codekid: 'EducationalApplication', rednexo: 'EducationalApplication' };
const ldProducto = (p, url) => ldjson({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: `${p.nombre} by ISKONEX`, applicationCategory: CATEGORIA_APP[p.slug] || 'BusinessApplication', operatingSystem: 'Web', description: p.breve, url, image: SITIO.url + `/assets/shots/${p.capturas[0][0]}.webp`, publisher: ORG, inLanguage: 'es' });
const ldFaq = (faq) => ldjson({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const cabSeccion = (kicker, titulo, texto = '', id = '', nivel = 2) => `<div class="sec-head"><p class="mono">${esc(kicker)}</p><h${nivel}${id ? ` id="${id}"` : ''}>${esc(titulo)}</h${nivel}>${texto ? `<p>${esc(texto)}</p>` : ''}</div>`;

/* ---------- formularios (FormSubmit → admin@iskonex.com). Tres variantes: rápido (portada), contacto y demostración ---------- */
const TEMAS_CONTACTO = ['Pregunta sobre un producto', 'Diseño de una página web', 'Ayuda con un producto que ya uso', 'Mis datos personales', 'Otro tema'];
function formulario({ tipo = 'rapido' } = {}) {
  const cfg = {
    rapido: { asunto: 'Nuevo contacto desde iskonex.com', tipo: 'contacto-rapido', boton: 'Enviar mensaje', datos: '' },
    contacto: { asunto: 'Contacto · ISKONEX', tipo: 'contacto', boton: 'Enviar mensaje', datos: ' data-asunto="Contacto" data-campo-asunto="tema" data-ok="Mensaje enviado. Te responderemos pronto."' },
    web: { asunto: 'Propuesta de página web · ISKONEX', tipo: 'pagina-web', boton: 'Solicitar propuesta', datos: ' data-asunto="Propuesta de página web" data-campo-asunto="proyecto" data-ok="Solicitud enviada. Te contactaremos para conversar sobre tu sitio."' },
    demo: { asunto: 'Solicitud de demostración · ISKONEX', tipo: 'demostracion', boton: 'Solicitar demostración', datos: ' data-asunto="Solicitud de demostración" data-campo-asunto="interes" data-ok="Solicitud enviada. Te contactaremos para coordinar la demostración."' },
  }[tipo];
  const campos = {
    rapido: `<div class="fila"><label>Nombre<input name="nombre" required maxlength="120" autocomplete="name"></label>
  <label>Correo<input type="email" name="email" required maxlength="160" autocomplete="email"></label></div>
  <label>Me interesa<select name="interes" id="interes">${['Quiero conocer los productos', ...PRODUCTOS.map((p) => `Solicitar una demostración · ${p.nombre}`), 'Diseño de una página web', 'Otra necesidad'].map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>
  <label>Mensaje<textarea name="mensaje" rows="4" required maxlength="4000" placeholder="Cuéntanos qué necesitas"></textarea></label>`,
    contacto: `<div class="fila"><label>Nombre<input name="nombre" required maxlength="120" autocomplete="name"></label>
  <label>Correo<input type="email" name="email" required maxlength="160" autocomplete="email"></label></div>
  <label>Tema<select name="tema" id="tema-consulta" required>${TEMAS_CONTACTO.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>
  <label>Mensaje<textarea name="mensaje" rows="5" required maxlength="4000" placeholder="Cuéntanos tu pregunta o inquietud"></textarea></label>`,
    web: `<div class="fila"><label>Nombre<input name="nombre" required maxlength="120" autocomplete="name"></label>
  <label>Correo<input type="email" name="email" required maxlength="160" autocomplete="email"></label></div>
  <div class="fila"><label>Empresa u organización<input name="empresa" maxlength="160" autocomplete="organization"></label>
  <label>Teléfono o WhatsApp (opcional)<input type="tel" name="telefono" maxlength="40" autocomplete="tel"></label></div>
  <label>Tu proyecto<select name="proyecto" required><option value="" disabled selected>Elige una opción</option><option>Página web nueva</option><option>Renovar mi página actual</option></select></label>
  <label>¿Qué necesitas?<textarea name="mensaje" rows="5" required maxlength="4000" placeholder="Cuéntanos de tu empresa, qué secciones imaginas y si ya tienes dominio"></textarea></label>`,
    demo: `<div class="fila"><label>Nombre<input name="nombre" required maxlength="120" autocomplete="name"></label>
  <label>Correo<input type="email" name="email" required maxlength="160" autocomplete="email"></label></div>
  <div class="fila"><label>Empresa u organización<input name="empresa" maxlength="160" autocomplete="organization"></label>
  <label>Teléfono o WhatsApp (opcional)<input type="tel" name="telefono" maxlength="40" autocomplete="tel"></label></div>
  <label>Producto<select name="interes" id="interes" required><option value="" disabled selected>Elige un producto</option>${PRODUCTOS.map((p) => `<option data-slug="${p.slug}">${esc(p.nombre)}</option>`).join('')}</select></label>
  <label>¿Qué quieres resolver?<textarea name="mensaje" rows="5" required maxlength="4000" placeholder="Cuéntanos tu caso y qué te gustaría ver en la demostración"></textarea></label>`,
  }[tipo];
  return `<form class="f" id="form" action="https://formsubmit.co/${SITIO.correo}" method="POST" novalidate${cfg.datos}>
  <input type="hidden" name="_subject" value="${esc(cfg.asunto)}">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_captcha" value="false">
  <input type="hidden" name="tipo" value="${cfg.tipo}">
  <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
  ${campos}
  <label class="consent"><input type="checkbox" name="acepta_privacidad" value="si" required><span>Autorizo el tratamiento de mis datos para responder a esta solicitud, según la <a href="/privacidad.html">política de privacidad</a>.</span></label>
  <button class="btn primary" type="submit">${cfg.boton}</button>
  <p class="status" id="status" role="status" aria-live="polite"></p>
</form>`;
}

/* ---------- tarjeta de producto ---------- */
function tarjeta(p, nivel = 3) {
  return `<article class="card-prod">
  <a class="logo-prod" href="/productos/${p.slug}/" aria-label="${esc(p.nombre)} by ISKONEX: conocer más">${logoProducto(p, altoTarjeta(p))}</a>
  <h${nivel} class="cat">${esc(p.categoria)}</h${nivel}>
  <p class="desc">${esc(p.breve)}</p>
  <a class="mas" href="/productos/${p.slug}/">Conocer más <span aria-hidden="true">&rarr;</span></a>
</article>`;
}
const gridProductos = (nivel = 3, clase = '') => `<div class="grid-prod${clase}">${PRODUCTOS.map((p) => tarjeta(p, nivel)).join('')}</div>`;

const franjaConfianza = () => `<section class="confianza" aria-labelledby="t-conf">
  <div class="wrap">
    <h2 id="t-conf" class="mono">Seguridad y confianza</h2>
    <ul>${CONFIANZA.map(([t, d, ic]) => `<li>${icono(ic)}<div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('')}</ul>
  </div>
</section>`;
const porSlug = (s) => PRODUCTOS.find((p) => p.slug === s);

const WA = SITIO.whatsapp;
const waTexto = (t) => (WA.enlace ? `<a href="${esc(WA.enlace)}" target="_blank" rel="noopener">${t}</a>` : `<span>${t}</span>`);
const botonWhatsApp = () => (WA.enlace ? `<a class="wa-flota" href="${esc(WA.enlace)}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)">${icono('whatsapp')}<span>WhatsApp</span></a>` : '');

/* ==================== PÁGINAS ==================== */
const paginas = [];

/* Capturas reales de los productos de ISKONEX (sin maquetas ni animaciones). */
const CAPTURAS_WEB = [
  ['vertice-reportes', 'Reportes de ventas de Vértice', 1280, 800, 'Vértice'],
  ['booking-panel', 'Panel de Hotelex', 1300, 860, 'Hotelex'],
  ['scrum-tablero', 'Tablero de Projex', 1300, 860, 'Projex'],
];
function escaparateWeb(n = 3) {
  const ven = ([f, alt, w, h, nom], cls, extra = '') => `<div class="ventana ${cls}"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>${esc(nom)}</span></div><img src="/assets/shots/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${extra} decoding="async"></div>`;
  return `<div class="escaparate">${ven(CAPTURAS_WEB[0], 'principal', ' fetchpriority="high"')}${n > 1 ? ven(CAPTURAS_WEB[1], 'flota a', ' loading="lazy"') : ''}${n > 2 ? ven(CAPTURAS_WEB[2], 'flota b', ' loading="lazy"') : ''}</div>`;
}

/* pantalla real que representa a cada producto en la portada */
const PANTALLA = {
  vertice: ['vertice-reportes', 'Reportes de ventas de Vértice', 1280, 800],
  hotelex: ['booking-panel', 'Panel de Hotelex', 1300, 860],
  teclex: ['teclex-inicio', 'Inicio de Teclex con la siguiente lección y el mapa de aventura', 1600, 802],
  codekid: ['codekid-mapa', 'Mapa de mundos de CodeKid', 1300, 820],
  projex: ['scrum-tablero', 'Tablero de Projex', 1300, 860],
  rednexo: ['rednexo-inicio', 'Panel de RedNexo con el sociograma interactivo de un grupo', 1889, 1250, ['rednexo-panel', 1889, 911]],
};

/* ---------- inicio ---------- */
paginas.push(pagina({
  ruta: '/', activo: 'inicio',
  titulo: 'ISKONEX · Software propio para empresas y educación',
  descripcion: 'ISKONEX desarrolla y comercializa un ecosistema de software propio: Vértice, Hotelex, Teclex, CodeKid, Projex y RedNexo.',
  extraHead: `\n${ldjson({ '@context': 'https://schema.org', ...ORG, slogan: SITIO.lema, description: 'Empresa de software con productos propios para comercio, hotelería, educación y gestión de equipos.' })}\n${ldjson({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'ISKONEX', url: SITIO.url, inLanguage: 'es' })}`,
  cuerpo: `<section class="hero escena" id="inicio" aria-labelledby="t-hero">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap hero-grid">
    <div class="hero-texto">
      <p class="mono">Empresa de software · Productos propios</p>
      <h1 id="t-hero">Un <span class="acento">ecosistema de software</span> para cada necesidad de tu organización.</h1>
      <p class="lead">Software especializado para empresas, organizaciones y educación, desarrollado y evolucionado por ISKONEX.</p>
      <p class="acciones"><a class="btn primary lg" href="/demostracion/">Solicitar demostración</a><a class="btn ghost claro lg" href="#productos">Ver los productos</a></p>
    </div>
    <div class="escaparate">
      <div class="ventana principal"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>Vértice</span></div><img src="/assets/shots/vertice-reportes.webp" alt="Reportes de ventas de Vértice" width="1280" height="800" decoding="async" fetchpriority="high"></div>
      <div class="ventana flota a"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>Hotelex</span></div><img src="/assets/shots/booking-panel.webp" alt="Panel de Hotelex" width="1300" height="860" loading="lazy" decoding="async"></div>
      <div class="ventana flota b"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>Projex</span></div><img src="/assets/shots/scrum-tablero.webp" alt="Tablero de Projex" width="1300" height="860" loading="lazy" decoding="async"></div>
    </div>
  </div>
  <div class="cinta" aria-label="Productos ISKONEX">
    <div class="cinta-pista">${PRODUCTOS.map((p) => `<a href="/productos/${p.slug}/">${img(p.logo.blanco, 30, 'cinta-logo', `${p.nombre} by ISKONEX`)}</a>`).join('')}${PRODUCTOS.map((p) => `<a href="/productos/${p.slug}/" tabindex="-1" aria-hidden="true">${img(p.logo.blanco, 30, 'cinta-logo')}</a>`).join('')}</div>
  </div>
</section>

${franjaConfianza()}

<section class="sec" id="productos" aria-labelledby="t-prod">
  <div class="wrap">
    ${cabSeccion('Nuestros productos', 'Seis productos, seis identidades', 'Cada producto funciona por sí solo y tiene su propio público. Todos comparten la misma forma de entrar, la misma seguridad y la misma visión.', 't-prod')}
    ${gridProductos(3, ' baraja')}
  </div>
</section>

<section class="sec eco" id="ecosistema" aria-labelledby="t-eco">
  <div class="wrap">
    ${cabSeccion('Un vistazo real', 'Así se ve cada producto', 'Pantallas reales de las aplicaciones. Recorre la lista y mira cómo trabaja cada una.', 't-eco')}
    <div class="eco-grid">
      <ol class="eco-lista">${PRODUCTOS.map((p, i) => `<li data-i="${i}"${i === 0 ? ' class="activo"' : ''}>
        <img class="eco-movil" src="/assets/shots/${(PANTALLA[p.slug][4] || PANTALLA[p.slug])[0]}.webp" alt="${esc(PANTALLA[p.slug][1])}" width="${(PANTALLA[p.slug][4] || PANTALLA[p.slug].slice(1))[1]}" height="${(PANTALLA[p.slug][4] || PANTALLA[p.slug].slice(1))[2]}" loading="lazy" decoding="async">
        <p class="mono">${esc(p.categoria)}</p><h3>${esc(p.nombre)}</h3><p>${esc(p.breve)}</p>
        <a class="mas" href="/productos/${p.slug}/">Conocer ${esc(p.nombre)} <span aria-hidden="true">&rarr;</span></a></li>`).join('')}</ol>
      <div class="eco-visor" aria-hidden="true"><div class="ventana"><div class="barra"><i></i><i></i><i></i><span>${esc(PRODUCTOS[0].nombre)}</span></div>
        <div class="eco-pila">${PRODUCTOS.map((p, i) => `<img src="/assets/shots/${PANTALLA[p.slug][0]}.webp" alt="" width="${PANTALLA[p.slug][2]}" height="${PANTALLA[p.slug][3]}"${i === 0 ? ' class="on"' : ' loading="lazy"'} decoding="async">`).join('')}</div></div></div>
    </div>
  </div>
</section>

<section class="sec web-inicio" id="paginas-web" aria-labelledby="t-wi">
  <div class="wrap dos">
    <div>
      ${cabSeccion('Páginas web', 'También diseñamos tu página web', `${PAGINAS_WEB.lead}`, 't-wi')}
      <div class="acciones"><a class="btn primary" href="/paginas-web/">Conocer el servicio</a><a class="btn ghost" href="/paginas-web/#propuesta">Solicitar propuesta</a></div>
    </div>
    ${escaparateWeb(2)}
  </div>
</section>

<section class="sec alt" id="empresa" aria-labelledby="t-emp">
  <div class="wrap dos">
    <div>
      <p class="mono">Nuestra empresa</p>
      <h2 id="t-emp">Tecnología que conecta ideas, equipos y resultados.</h2>
      <p class="lead">Desarrollamos soluciones de software que simplifican procesos, potencian organizaciones y ayudan a empresas y personas a alcanzar sus objetivos mediante tecnología accesible, confiable e innovadora.</p>
      <p class="acciones"><a class="btn primary" href="/empresa/">Conoce ISKONEX</a></p>
    </div>
    <ul class="datos" aria-label="ISKONEX en cifras">
      <li><b>6</b><span>productos propios, cada uno con su identidad</span></li>
      <li><b>4</b><span>sectores: comercio, hotelería, educación y gestión de equipos</span></li>
      <li><b>100&nbsp;%</b><span>en la nube: se usan desde el navegador</span></li>
    </ul>
  </div>
</section>

<section class="hero escena cierre" aria-labelledby="t-cie">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap centro">
    <p class="mono">El siguiente paso</p>
    <h2 id="t-cie">Lleva tu organización <span class="acento">al siguiente nivel.</span></h2>
    <p class="lead">Pide una demostración y mira, con tus propias necesidades, el producto que mejor encaja.</p>
    <p class="acciones"><a class="btn primary lg" href="/demostracion/">Solicitar demostración</a><a class="btn ghost claro lg" href="/contacto/">Hablar con nosotros</a></p>
  </div>
</section>

<section class="sec" id="filosofia" aria-labelledby="t-fil">
  <div class="wrap">
    ${cabSeccion('Nuestra filosofía tecnológica', 'Cuatro pilares guían cada producto', '', 't-fil')}
    <div class="pilares">${PILARES.map(([t, d, ic]) => `<div class="pilar">${icono(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="sec alt" id="beneficios" aria-labelledby="t-ben">
  <div class="wrap">
    ${cabSeccion('Beneficios ISKONEX', 'Lo que todos los productos tienen en común', 'Construimos sobre una base compartida para que no tengas que aprender cada herramienta desde cero.', 't-ben')}
    <div class="beneficios">${BENEFICIOS.map(([t, d, ic]) => `<div class="beneficio">${icono(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="sec banda" id="contacto-rapido" aria-labelledby="t-con">
  <div class="wrap dos">
    <div>
      <p class="mono">Contacto rápido</p>
      <h2 id="t-con">Hablemos de tu organización.</h2>
      <p class="lead">Cuéntanos qué necesitas resolver. Te respondemos con una propuesta inicial.</p>
      <p class="correo-linea">${icono('mail')}<a href="mailto:${SITIO.correo}">${SITIO.correo}</a></p>
      <p><a class="btn ghost claro" href="/contacto/">Ver todas las opciones de contacto</a></p>
    </div>
    <div class="caja-form">${formulario({ tipo: 'rapido' })}</div>
  </div>
</section>`,
}));

/* ---------- índice de productos ---------- */
paginas.push(pagina({
  ruta: '/productos/', activo: 'productos',
  titulo: 'Nuestros productos · ISKONEX', descripcion: 'Conoce los seis productos de software de ISKONEX: gestión comercial, hotelera, educación, proyectos ágiles y redes de relaciones escolares.',
  cuerpo: `<section class="sec primera" aria-labelledby="t-pr">
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Nuestros productos']])}
    ${cabSeccion('Nuestros productos', 'El ecosistema ISKONEX', 'Cada producto tiene su propia identidad, su propio público y su propia propuesta de valor. Elige el que responde a tu necesidad.', 't-pr', 1)}
    ${gridProductos(2)}
  </div>
</section>`,
}));

/* ---------- una página por producto ---------- */
function paginaProducto(p) {
  const cap = p.capturas.map(([f, etiqueta, alt, w, h, clip]) => ({ src: `/assets/shots/${f}.webp`, etiqueta, alt, w: w || 1300, h: h || 860, clip: clip ? `/assets/clips/${clip}` : '' }));
  const primera = cap[0];
  const demo = `/demostracion/?producto=${p.slug}`;
  const ext = Boolean(p.modulos);
  const secNegocios = p.negocios ? `<section class="sec" aria-labelledby="t-neg">
  <div class="wrap">
    ${cabSeccion('Tipos de negocio', `¿Para quién es ${p.nombre}?`, p.negocios.intro, 't-neg')}
    <div class="tres">${p.negocios.items.map(([t, d]) => { const vt = p.slug === 'vertice' && VERTICE_TIPOS.find((x) => x.tipo === t);
      return `<div class="tarj"><h3>${esc(t)}</h3><p>${esc(d)}</p>${vt ? `<a class="mas" href="/productos/vertice/${vt.slug}/">Vértice para ${esc(vt.para)} <span aria-hidden="true">&rarr;</span></a>` : ''}</div>`; }).join('')}</div>
  </div>
</section>

` : '';
  const secFunciones = ext ? `<section class="sec alt" aria-labelledby="t-fun">
  <div class="wrap">
    ${cabSeccion('Funcionalidades', 'Lo que incluye', '', 't-fun')}
    <div class="tres modulos">${p.modulos.map(([t, l]) => `<div class="tarj"><h3>${esc(t)}</h3><ul class="lista-mod">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>` : `<section class="sec" aria-labelledby="t-fun">
  <div class="wrap">
    ${cabSeccion('Funcionalidades', 'Lo que incluye', '', 't-fun')}
    <ul class="lista-fun">${p.funciones.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
  </div>
</section>`;
  const secPasos = p.pasos ? `<section class="sec alt" aria-labelledby="t-pas">
  <div class="wrap">
    ${cabSeccion('Puesta en marcha', p.pasos.titulo, p.pasos.intro, 't-pas')}
    <ol class="pasos-lista">${p.pasos.items.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

` : '';
  return pagina({
    ruta: `/productos/${p.slug}/`, activo: 'productos',
    titulo: SEO_PRODUCTO[p.slug] ? SEO_PRODUCTO[p.slug][0] : `${p.nombre} by ISKONEX · ${p.categoria}`, descripcion: SEO_PRODUCTO[p.slug] ? SEO_PRODUCTO[p.slug][1] : `${p.nombre} by ISKONEX. ${p.breve}`,
    extraHead: `\n${ldProducto(p, `${SITIO.url}/productos/${p.slug}/`)}\n${ldFaq(p.faq)}`,
    cuerpo: `<section class="hero escena p-escena" aria-labelledby="t-p">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Nuestros productos', '/productos/'], [p.nombre]])}
    <div class="hero-grid">
      <div class="hero-texto">
        <div class="p-logo">${img(p.logo.blanco, altoHero(p), 'p-logo-img', `${p.nombre} by ISKONEX`, 'decoding="async"')}</div>
        <p class="mono cat-linea">${esc(p.categoria)}</p>
        <h1 id="t-p">${esc(p.titular)}</h1>
        <p class="lead">${esc(p.propuesta)}</p>
        <div class="acciones"><a class="btn primary lg" href="${demo}">Solicitar demostración</a><a class="btn ghost claro lg" href="${esc(p.entrar.url)}" rel="noopener">${esc(p.entrar.texto)}</a></div>
      </div>
      <div class="escaparate${primera.clip ? ' con-clip' : ''}">
        <div class="ventana principal"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>${esc(p.nombre)}</span></div>${primera.clip ? `<video class="clip" autoplay muted loop playsinline preload="auto" poster="${primera.src}" width="${primera.w}" height="${primera.h}" aria-label="${esc(primera.alt)}"><source src="${primera.clip}.webm" type="video/webm"><source src="${primera.clip}.mp4" type="video/mp4"></video>` : `<img src="${primera.src}" alt="${esc(primera.alt)}" width="${primera.w}" height="${primera.h}" decoding="async" fetchpriority="high">`}</div>
        ${cap[1] && !primera.clip ? `<div class="ventana flota a"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>${esc(p.nombre)}</span></div><img src="${cap[1].src}" alt="${esc(cap[1].alt)}" width="${cap[1].w}" height="${cap[1].h}" loading="lazy" decoding="async"></div>` : ''}
        ${cap[2] && !primera.clip ? `<div class="ventana flota b"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>${esc(p.nombre)}</span></div><img src="${cap[2].src}" alt="${esc(cap[2].alt)}" width="${cap[2].w}" height="${cap[2].h}" loading="lazy" decoding="async"></div>` : ''}
      </div>
    </div>
  </div>
</section>

<section class="sec alt" aria-labelledby="t-prob">
  <div class="wrap">
    ${cabSeccion('Problemas que resuelve', `Para qué sirve ${p.nombre}`, '', 't-prob')}
    <div class="tres">${p.problemas.map(([t, d]) => `<div class="tarj"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>

${secNegocios}${secFunciones}

<section class="sec${ext ? '' : ' alt'}" aria-labelledby="t-ben">
  <div class="wrap">
    ${cabSeccion('Beneficios', 'Lo que ganas', '', 't-ben')}
    <div class="cuatro">${p.beneficios.map(([t, d]) => `<div class="tarj"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>

${secPasos}<section class="sec" aria-labelledby="t-cap">
  <div class="wrap">
    ${cabSeccion('Producto real', 'Así se ve por dentro', 'Capturas reales de la plataforma con datos de demostración.', 't-cap')}
    <div class="visor" data-visor>
      <figure class="frame"><div class="bar"><i></i><i></i><i></i><span class="mono">${esc(primera.etiqueta)}</span></div><img src="${primera.src}" alt="${esc(primera.alt)}" width="${primera.w}" height="${primera.h}" loading="lazy"></figure>
      <div class="thumbs${cap.length > 4 ? ' varias' : ''}">${cap.map((c, i) => `<button type="button"${i === 0 ? ' class="on"' : ''} data-src="${c.src}" data-label="${esc(c.etiqueta)}" data-alt="${esc(c.alt)}"><img src="${c.src}" alt="" width="${c.w}" height="${c.h}" loading="lazy"><span class="mono">${esc(c.etiqueta.split('· ')[1] || c.etiqueta)}</span></button>`).join('')}</div>
    </div>
  </div>
</section>

<section class="sec alt" aria-labelledby="t-faq">
  <div class="wrap estrecho">
    ${cabSeccion('Preguntas frecuentes', `Sobre ${p.nombre}`, '', 't-faq')}
    <div class="faq">${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="sec banda" aria-labelledby="t-cta">
  <div class="wrap centro">
    <h2 id="t-cta">${p.demo ? 'Pruébalo con tu equipo.' : 'Empieza con tu organización.'}</h2>
    <p class="lead">Cuéntanos tu caso y te mostramos ${esc(p.nombre)} funcionando.</p>
    <div class="acciones"><a class="btn primary" href="${demo}">Solicitar demostración</a>${p.demo ? `<a class="btn ghost claro" href="${esc(p.demo.url)}" rel="noopener">${esc(p.demo.texto)}</a>` : `<a class="btn ghost claro" href="${esc(p.entrar.url)}" rel="noopener">${esc(p.entrar.texto)}</a>`}</div>
    <p class="firma mono">${esc(p.nombre)} · BY ISKONEX</p>
  </div>
</section>`,
  });
}

/* ---------- soluciones por sector ---------- */
paginas.push(pagina({
  ruta: '/soluciones/', activo: 'soluciones',
  titulo: 'Soluciones por sector · ISKONEX', descripcion: 'Software ISKONEX para comercio y tiendas, hotelería, educación y equipos de trabajo.',
  cuerpo: `<section class="hero escena cab-pag sol-hero" aria-labelledby="t-sol">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap sol-hero-grid">
    <div>
      ${migas([['Inicio', '/'], ['Soluciones']])}
      ${cabSeccion('Soluciones por sector', 'Encuentra lo que tu organización necesita', 'Cada sector tiene sus propios retos. Elige el tuyo y mira qué producto lo resuelve.', 't-sol', 1)}
    </div>
    <nav class="sol-elige" aria-label="Ir a un sector">
      <p class="mono">Elige tu sector</p>
      ${[...SECTORES.map((x) => [x.slug, x.icono, x.nombre]), ['paginas-web', 'pantalla', 'Diseño de páginas web']].map(([id, ic, n]) => `<a href="#${id}">${icono(ic)}<span>${esc(n)}</span><i aria-hidden="true">&darr;</i></a>`).join('')}
    </nav>
  </div>
</section>

<section class="sec" aria-label="Sectores">
  <div class="wrap">
    <div class="bento">${SECTORES.map((x) => {
      const ps = x.productos.map(porSlug), varios = ps.length > 1;
      return `<a class="bt bt-${x.slug}" id="${x.slug}" href="/soluciones/${x.slug}/">
  <span class="bt-vis" aria-hidden="true">${ps.map((q) => logoProducto(q, varios ? 34 : altoTarjeta(q))).join('')}</span>
  <span class="bt-txt"><h2>${esc(x.nombre)}</h2><p>${esc(x.intro)}</p><span class="mas">Ver la solución <span aria-hidden="true">&rarr;</span></span></span>
</a>`;
    }).join('')}<article class="bt bt-web" id="paginas-web">
  <span class="bt-vis" aria-hidden="true">${icono('pantalla', 'ic ic-grande')}</span>
  <div class="bt-txt"><span class="mono">Servicio</span><h2>Diseño de páginas web</h2><p>${esc(PAGINAS_WEB.lead)}</p><p class="acciones"><a class="btn primary" href="/paginas-web/">Ver el servicio</a><a class="btn ghost claro" href="/paginas-web/#propuesta">Solicitar propuesta</a></p></div>
</article></div>
  </div>
</section>

${franjaConfianza()}`,
}));
for (const x of SECTORES) {
  const ps = x.productos.map(porSlug);
  const demo = ps.length === 1 ? `/demostracion/?producto=${ps[0].slug}` : '/demostracion/';
  paginas.push(pagina({
    ruta: `/soluciones/${x.slug}/`, activo: 'soluciones',
    titulo: `${x.nombre} · Soluciones ISKONEX`, descripcion: `${x.intro}`,
    cuerpo: `<section class="hero escena cab-pag" aria-labelledby="t-sx">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Soluciones', '/soluciones/'], [x.nombre]])}
    ${cabSeccion(x.nombre, x.titular, x.intro, 't-sx', 1)}
    <p class="acciones"><a class="btn primary lg" href="${demo}">Solicitar demostración</a><a class="btn ghost claro lg" href="#productos-sector">Ver ${ps.length === 1 ? 'el producto' : 'los productos'}</a></p>
  </div>
</section>

<section class="sec" aria-labelledby="t-ret">
  <div class="wrap">
    ${cabSeccion('Retos del sector', 'Lo que resolvemos', '', 't-ret')}
    <div class="tres">${ps.flatMap((p) => p.problemas.map(([t, d]) => `<div class="tarj">${ps.length > 1 ? `<p class="mono etiqueta-prod">${esc(p.nombre)}</p>` : ''}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`)).join('')}</div>
  </div>
</section>

<section class="sec alt" id="productos-sector" aria-labelledby="t-ps">
  <div class="wrap">
    ${cabSeccion('La solución', ps.length === 1 ? `${ps[0].nombre} by ISKONEX` : 'Productos para este sector', '', 't-ps')}
    <div class="grid-prod${ps.length === 1 ? ' uno' : ''}">${ps.map((p) => tarjeta(p, 3)).join('')}</div>
  </div>
</section>

${franjaConfianza()}

<section class="sec banda" aria-labelledby="t-cta">
  <div class="wrap centro">
    <h2 id="t-cta">Veámoslo con tu caso.</h2>
    <p class="lead">Cuéntanos qué necesitas resolver y te mostramos la solución funcionando.</p>
    <div class="acciones"><a class="btn primary" href="${demo}">Solicitar demostración</a><a class="btn ghost claro" href="/contacto/">Hablar con nosotros</a></div>
  </div>
</section>`,
  }));
}

/* ---------- servicio: páginas web con módulo de administración ---------- */

const W = PAGINAS_WEB;
paginas.push(pagina({
  ruta: '/paginas-web/', activo: 'soluciones',
  titulo: 'Diseño de páginas web con administrador de contenido · ISKONEX',
  descripcion: 'Diseñamos páginas web modernas para empresas, adaptadas a celular y listas para Google, con un módulo de administración para cambiar imágenes y textos sin programar.',
  extraHead: `\n${ldjson({ '@context': 'https://schema.org', '@type': 'Service', name: 'Diseño de páginas web con módulo de administración', serviceType: 'Diseño y desarrollo de páginas web', description: W.lead, url: `${SITIO.url}/paginas-web/`, provider: ORG, inLanguage: 'es' })}\n${ldFaq(W.faq)}`,
  cuerpo: `<section class="hero escena web-escena" aria-labelledby="t-web">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Páginas web']])}
    <div class="hero-grid">
      <div class="hero-texto">
        <p class="mono cat-linea">Diseño de páginas web</p>
        <h1 id="t-web">${esc(W.titular)}</h1>
        <p class="lead">${esc(W.lead)}</p>
        <div class="acciones"><a class="btn primary lg" href="#propuesta">Solicitar propuesta</a><a class="btn ghost claro lg" href="#incluye">Ver qué incluye</a></div>
      </div>
      ${escaparateWeb(3)}
    </div>
  </div>
</section>

<section class="sec" id="incluye" aria-labelledby="t-inc">
  <div class="wrap">
    ${cabSeccion('Qué incluye', 'Un sitio que trabaja para tu empresa', 'Todo lo necesario para que tu página se vea profesional, la encuentren y la puedas mantener al día.', 't-inc')}
    <div class="tres">${W.incluye.map(([t, d, ic]) => `<div class="tarj">${icono(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="sec banda galeria" id="galeria" aria-labelledby="t-gal">
  <div class="wrap">
    ${cabSeccion('Galería', W.galeria.titulo, W.galeria.texto, 't-gal')}
    <div class="mosaico">${W.galeria.fotos.map(([f, alt, w, h]) => `<figure><img src="/assets/fotos/${f}-1920.webp" srcset="/assets/fotos/${f}-960.webp 960w, /assets/fotos/${f}-1920.webp 1920w" sizes="(max-width:760px) 100vw, 60vw" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`).join('')}</div>
  </div>
</section>

<section class="sec alt" id="administrador" aria-labelledby="t-adm">
  <div class="wrap dos">
    <div>
      ${cabSeccion('Módulo de administración', 'Tu sitio, siempre al día', 'Cambiar una foto o un texto no debería costarte una llamada al programador.', 't-adm')}
      <ul class="ticks">${W.admin.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
    <figure class="figura-web"><div class="ventana"><div class="barra" aria-hidden="true"><i></i><i></i><i></i><span>RedNexo</span></div><img src="/assets/shots/rednexo-panel.webp" alt="Panel de administración de RedNexo, uno de nuestros productos" width="1889" height="1250" loading="lazy" decoding="async"></div><figcaption>Así de claros son los paneles de nuestros productos. El administrador de tu sitio buscará lo mismo: textos e imágenes en un solo lugar.</figcaption></figure>
  </div>
</section>

<section class="sec" aria-labelledby="t-pasos">
  <div class="wrap">
    ${cabSeccion('Cómo trabajamos', 'De la idea a tu sitio en línea', '', 't-pasos')}
    <ol class="pasos-lista">${W.pasos.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec alt" aria-labelledby="t-faq">
  <div class="wrap estrecho">
    ${cabSeccion('Preguntas frecuentes', 'Sobre las páginas web', '', 't-faq')}
    <div class="faq">${W.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="sec" id="propuesta" aria-labelledby="t-form">
  <div class="wrap">
    <div class="dos tope">
      <div>
        ${cabSeccion('Propuesta', 'Cuéntanos de tu proyecto', 'Te respondemos para conversar sobre tu sitio y enviarte una propuesta según lo que necesitas.', 't-prop')}
        <div class="bloque-info"><h2>¿Prefieres escribirnos?</h2>
          <p class="correo-linea">${icono('mail')}<a href="mailto:${SITIO.correo}">${SITIO.correo}</a></p>
          <p class="correo-linea">${icono('whatsapp')}${waTexto(`<b>${esc(WA.usuario)}</b>`)}</p>
        </div>
      </div>
      <div class="caja-form"><h2 class="h-form" id="t-form">Solicita tu propuesta</h2>${formulario({ tipo: 'web' })}</div>
    </div>
  </div>
</section>`,
}));

/* ---------- empresa ---------- */
paginas.push(pagina({
  ruta: '/empresa/', activo: 'empresa',
  titulo: 'Nuestra empresa · ISKONEX', descripcion: 'Quiénes somos, misión y visión, política de calidad y compromisos de ISKONEX, empresa de software con productos propios.',
  cuerpo: `<section class="hero escena cab-pag" id="quienes-somos" aria-labelledby="t-q">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap estrecho">
    ${migas([['Inicio', '/'], ['Nuestra empresa']])}
    ${cabSeccion('Quiénes somos', 'Una empresa tecnológica con productos propios', '', 't-q', 1)}
    ${EMPRESA.quienes.map((t) => `<p class="lead">${esc(t)}</p>`).join('')}
  </div>
</section>

<section class="sec alt" id="mision-vision" aria-labelledby="t-mv">
  <div class="wrap">
    ${cabSeccion('Misión y visión', 'Hacia dónde vamos y cómo trabajamos', '', 't-mv')}
    <div class="dos-col"><div class="tarj grande"><h3>Nuestra visión</h3><p>${esc(EMPRESA.vision)}</p></div><div class="tarj grande"><h3>Nuestra misión</h3><p>${esc(EMPRESA.mision)}</p></div></div>
  </div>
</section>

<section class="sec" id="politica-de-calidad" aria-labelledby="t-pc">
  <div class="wrap estrecho">
    ${cabSeccion('Política de calidad', 'Calidad, seguridad, transparencia e innovación', '', 't-pc')}
    ${EMPRESA.calidad.map((t) => `<p>${esc(t)}</p>`).join('')}
  </div>
</section>

<section class="sec alt" id="compromisos" aria-labelledby="t-co">
  <div class="wrap">
    ${cabSeccion('Nuestro compromiso', 'Nuestros seis compromisos', '', 't-co')}
    <ol class="compromisos">${COMPROMISOS.map(([t, ic, d], i) => `<li>${icono(ic)}<span class="num mono">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

${PENDIENTES.equipo ? `

<section class="sec" id="equipo" aria-labelledby="t-eq">
  <div class="wrap estrecho">
    ${cabSeccion('Nuestro equipo', 'Las personas detrás de ISKONEX', '', 't-eq')}
    <p>Estamos preparando la presentación de nuestro equipo. Mientras tanto, puedes escribirnos y te atenderá una persona del equipo.</p>
    <p class="acciones"><a class="btn primary" href="/contacto/">Hablar con nosotros</a></p>
  </div>
</section>` : ''}`,
}));

/* ---------- soporte (sin inventar sistemas que aún no existen) ---------- */
paginas.push(pagina({
  ruta: '/soporte/', activo: 'soporte',
  titulo: 'Soporte · ISKONEX', descripcion: 'Preguntas frecuentes y cómo pedir soporte técnico para los productos ISKONEX: Vértice, Hotelex, Teclex, CodeKid, Projex y RedNexo.',
  cuerpo: `<section class="hero escena cab-pag" aria-labelledby="t-so">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap estrecho">
    ${migas([['Inicio', '/'], ['Soporte']])}
    ${cabSeccion('Soporte', 'Estamos para acompañarte', 'Aquí encuentras cómo resolver dudas y cómo pedir ayuda con cualquiera de los seis productos.', 't-so', 1)}
  </div>
</section>

${PENDIENTES.centroAyuda ? `<section class="sec alt" id="centro-de-ayuda" aria-labelledby="t-ca">
  <div class="wrap estrecho">
    ${cabSeccion('Centro de ayuda', 'En preparación', '', 't-ca')}
    <p>Estamos organizando guías paso a paso para cada producto. Cuando estén publicadas, las encontrarás aquí.</p>
  </div>
</section>

` : ''}${PENDIENTES.documentacion ? `<section class="sec" id="documentacion" aria-labelledby="t-do">
  <div class="wrap estrecho">
    ${cabSeccion('Documentación', 'En preparación', '', 't-do')}
    <p>Los manuales de cada producto aún no están publicados en este sitio. Si necesitas uno ahora, <a href="/contacto/">escríbenos</a> y te lo hacemos llegar.</p>
  </div>
</section>

` : ''}<section class="sec alt" id="preguntas-frecuentes" aria-labelledby="t-pf">
  <div class="wrap estrecho">
    ${cabSeccion('Preguntas frecuentes', 'Lo que más nos preguntan', '', 't-pf')}
    <div class="faq">${FAQ_GENERAL.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
    <p class="mt">¿Buscas algo de un producto en particular? Cada página de producto tiene sus propias preguntas frecuentes.</p>
  </div>
</section>

<section class="sec" id="soporte-tecnico" aria-labelledby="t-st">
  <div class="wrap estrecho">
    ${cabSeccion('Soporte técnico', 'Cuéntanos qué pasó', '', 't-st')}
    <p>Escríbenos a <a href="mailto:${SITIO.correo}">${SITIO.correo}</a> o usa el <a href="/contacto/">formulario de contacto</a>. Para ayudarte más rápido, incluye:</p>
    <ul class="ticks"><li>El producto y la organización donde ocurre.</li><li>Qué intentabas hacer y qué pasó.</li><li>Una captura de pantalla, si puedes.</li></ul>
  </div>
</section>`,
}));

/* ---------- contacto: preguntas, dudas e inquietudes ---------- */
paginas.push(pagina({
  ruta: '/contacto/', activo: 'contacto',
  titulo: 'Contacto · ISKONEX', descripcion: 'Escríbenos si tienes una pregunta o una duda sobre ISKONEX y sus productos: Vértice, Hotelex, Teclex, CodeKid, Projex y RedNexo.',
  cuerpo: `<section class="hero escena cab-pag" aria-labelledby="t-ct">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Contacto']])}
    ${cabSeccion('Contacto', '¿En qué podemos ayudarte?', 'Escríbenos si tienes una pregunta, una duda o algo que comentarnos sobre ISKONEX y sus productos.', 't-ct', 1)}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="dos tope">
      <div>
        <div class="bloque-info" id="por-correo">
          <h2>Por correo</h2>
          <p class="correo-linea">${icono('mail')}<a href="mailto:${SITIO.correo}">${SITIO.correo}</a></p>
          <p>También puedes usar el formulario: te respondemos por correo.</p>
        </div>
        <div class="bloque-info" id="por-whatsapp">
          <h2>Por WhatsApp</h2>
          <p class="correo-linea">${icono('whatsapp')}${waTexto(`<b>${esc(WA.usuario)}</b>`)}</p>
          <p>Búscanos en WhatsApp como <b>${esc(WA.usuario)}</b> para preguntas rápidas sobre los productos.</p>
        </div>
        <div class="bloque-info" id="ayuda-producto">
          <h2>¿Ya usas un producto y necesitas ayuda?</h2>
          <p>Mira <a href="/soporte/#soporte-tecnico">cómo pedir soporte técnico</a> y qué información incluir para que podamos ayudarte más rápido.</p>
        </div>
        <div class="bloque-info" id="datos-personales">
          <h2>Tus datos personales</h2>
          <p>Para conocer, actualizar o suprimir tus datos, escríbenos. El procedimiento está en la <a href="/privacidad.html">política de privacidad</a>.</p>
        </div>
        <div class="bloque-info" id="ver-producto">
          <h2>¿Quieres ver un producto funcionando?</h2>
          <p><a href="/demostracion/">Solicita una demostración</a> y te contactamos para coordinarla.</p>
        </div>
        ${PENDIENTES.redes ? `<div class="bloque-info" id="redes-sociales"><h2>Redes sociales</h2><p>Pronto publicaremos nuestros perfiles oficiales.</p></div>` : ''}
      </div>
      <div class="caja-form" id="formulario"><h2 class="h-form" id="t-form">Escríbenos</h2>${formulario({ tipo: 'contacto' })}</div>
    </div>
  </div>
</section>`,
}));

/* ---------- demostración: quien ya quiere ver un producto ---------- */
paginas.push(pagina({
  ruta: '/demostracion/', activo: '',
  titulo: 'Solicitar una demostración · ISKONEX', descripcion: 'Solicita una demostración de Vértice, Hotelex, Teclex, CodeKid, Projex o RedNexo. Cuéntanos qué quieres resolver y te contactamos para coordinarla.',
  cuerpo: `<section class="hero escena cab-pag" aria-labelledby="t-dm">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Solicitar demostración']])}
    ${cabSeccion('Demostración', 'Mira ISKONEX funcionando', 'Cuéntanos qué producto te interesa y qué quieres resolver. Te contactamos para coordinar la demostración.', 't-dm', 1)}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="dos tope">
      <div>
        <div class="bloque-info" id="elige-producto">
          <h2>Elige el producto</h2>
          <div class="elige" role="group" aria-label="Producto de interés">${PRODUCTOS.map((p) => `<a href="/demostracion/?producto=${p.slug}" data-producto="${p.slug}">${logoProducto(p, 34)}</a>`).join('')}</div>
        </div>
        <div class="bloque-info" id="como-funciona">
          <h2>Cómo funciona</h2>
          <ol class="pasos-demo">
            <li><b>Cuéntanos tu caso.</b> Elige el producto y escribe qué quieres resolver.</li>
            <li><b>Coordinamos contigo.</b> Te contactamos para acordar la demostración.</li>
            <li><b>Te lo mostramos funcionando.</b> Ves el producto y resuelves tus dudas.</li>
          </ol>
        </div>
      </div>
      <div class="caja-form" id="formulario"><h2 class="h-form" id="t-form">Solicita tu demostración</h2>${formulario({ tipo: 'demo' })}</div>
    </div>
  </div>
</section>`,
}));

/* ---------- privacidad: conserva el texto existente ---------- */
{
  const orig = fs.existsSync(path.join(RAIZ, 'data', 'privacidad.html')) ? fs.readFileSync(path.join(RAIZ, 'data', 'privacidad.html'), 'utf8') : '';
  paginas.push(pagina({
    ruta: '/privacidad.html', activo: '', titulo: 'Política de privacidad · ISKONEX', descripcion: 'Política de privacidad de ISKONEX: qué datos personales recibe este sitio, para qué se usan, tus derechos y cómo ejercerlos.',
    cuerpo: `<section class="sec primera"><div class="wrap estrecho legal-txt">${migas([['Inicio', '/'], ['Política de privacidad']])}${orig}</div></section>`,
  }));
}

/* ---------- 404 ---------- */
paginas.push(pagina({
  ruta: '/404.html', activo: '', robots: 'noindex', titulo: 'Página no encontrada · ISKONEX', descripcion: 'La página que buscas no existe o cambió de dirección.',
  cuerpo: `<section class="sec primera"><div class="wrap estrecho centro"><p class="mono">Error 404</p><h1>No encontramos esa página</h1><p class="lead">Puede que haya cambiado de dirección. Vuelve al inicio o revisa nuestros productos.</p><p class="acciones"><a class="btn primary" href="/">Ir al inicio</a><a class="btn ghost" href="/productos/">Ver productos</a></p></div></section>`,
}));

/* ---------- Vértice por tipo de negocio (páginas para búsquedas específicas en Google) ---------- */
{
  const v = PRODUCTOS.find((p) => p.slug === 'vertice');
  for (const t of VERTICE_TIPOS) {
    const item = v.negocios.items.find(([n]) => n === t.tipo);
    if (!item) throw new Error(`Tipo de negocio sin datos en Vértice: ${t.tipo}`);
    const ruta = `/productos/vertice/${t.slug}/`, demo = '/demostracion/?producto=vertice';
    const otros = VERTICE_TIPOS.filter((x) => x !== t);
    paginas.push(pagina({
      ruta, activo: 'productos', titulo: t.titulo,
      descripcion: `Vértice, software para ${t.para}: inventario por sucursal, ventas en caja y cuadre de caja, con los campos que tu negocio necesita.`,
      extraHead: `\n${ldProducto(v, SITIO.url + ruta)}`,
      cuerpo: `<section class="hero escena cab-pag" aria-labelledby="t-vt">
  <canvas class="red-hero" aria-hidden="true"></canvas>
  <div class="wrap">
    ${migas([['Inicio', '/'], ['Nuestros productos', '/productos/'], ['Vértice', '/productos/vertice/'], [t.tipo]])}
    ${cabSeccion(`Vértice para ${t.tipo.toLowerCase()}`, `Software para ${t.para}: inventario, ventas y caja en un solo sistema.`, `Al crear el negocio eliges «${t.tipo}» y Vértice ajusta los campos del producto: ${item[1].charAt(0).toLowerCase() + item[1].slice(1)}`, 't-vt', 1)}
    <p class="acciones"><a class="btn primary lg" href="${demo}">Solicitar demostración</a><a class="btn ghost claro lg" href="/productos/vertice/">Conocer Vértice completo</a></p>
  </div>
</section>

<section class="sec" aria-labelledby="t-vp">
  <div class="wrap">
    ${cabSeccion('Lo que resuelve', `Para qué sirve Vértice en ${t.para}`, '', 't-vp')}
    <div class="tres">${v.problemas.map(([a, b]) => `<div class="tarj"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="sec alt" aria-labelledby="t-vm">
  <div class="wrap">
    ${cabSeccion('Funciones', 'Todo lo que incluye', 'Las mismas funciones para cualquier tipo de negocio; los campos del producto se adaptan al tuyo.', 't-vm')}
    <div class="tres modulos">${v.modulos.map(([m, fs]) => `<div class="tarj"><h3>${esc(m)}</h3><ul class="lista-mod">${fs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>

<section class="sec" aria-labelledby="t-vo">
  <div class="wrap">
    ${cabSeccion('Otros negocios', 'Vértice también se adapta a', '', 't-vo')}
    <ul class="otros-tipos">${otros.map((x) => `<li><a href="/productos/vertice/${x.slug}/">${esc(x.tipo)}</a></li>`).join('')}</ul>
  </div>
</section>

<section class="sec banda" aria-labelledby="t-cta">
  <div class="wrap centro">
    <h2 id="t-cta">Míralo funcionando en ${esc(t.para)}.</h2>
    <p class="lead">Cuéntanos cómo es tu negocio y te mostramos Vértice con tus productos.</p>
    <div class="acciones"><a class="btn primary" href="${demo}">Solicitar demostración</a><a class="btn ghost claro" href="/contacto/">Hablar con nosotros</a></div>
  </div>
</section>`,
    }));
  }
}

/* ---------- escribir todo ---------- */
const salidas = new Map();
for (const html of paginas) { const m = html.match(/rel="canonical" href="https:\/\/iskonex\.com([^"]*)"/); salidas.set(m[1], html); }
for (const p of PRODUCTOS) salidas.set(`/productos/${p.slug}/`, paginaProducto(p));
const archivo = (ruta) => ruta.endsWith('/') ? ruta.slice(1) + 'index.html' : ruta.slice(1);
for (const [ruta, html] of salidas) escribir(archivo(ruta), html);

const indexables = [...salidas.keys()].filter((r) => r !== '/404.html');
escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexables.map((r) => `  <url><loc>${SITIO.url}${r}</loc></url>`).join('\n')}\n</urlset>\n`);
escribir('_redirects', '/calidad.html /empresa/#politica-de-calidad 301\n');
console.log(`Generadas ${salidas.size} páginas + sitemap.xml + _redirects`);
