# ISKONEX · portal de la empresa (iskonex.com)

Sitio estático (sin compilación) con la presentación de la empresa y de todos sus productos. GitHub → Cloudflare Workers Builds.
Comando de compilación: ninguno. Comando de implementación: `npx wrangler deploy`.

- `public/index.html` portal: productos, vistas reales, plataforma, cómo trabajamos, servicio, visión/misión/calidad, cómo empezar y contacto.
- `public/calidad.html` visión, misión y política de calidad. `public/privacidad.html` política de privacidad. `public/404.html`.
- `public/css/site.css` y `legal.css`, `public/js/site.js` y `tema.js`: **todo externo**, porque `_headers` aplica una política de seguridad sin estilos ni scripts incrustados (`script-src 'self'`). No añadir `<style>`, `<script>` ni `style=""` dentro de las páginas.
- Modo claro/oscuro: sigue el sistema y se recuerda con el botón (`tema.js`).
- `public/brand/` logos (`ISKONEX_*.svg`, `iskonex-*.png`, `og-iskonex.png`) y `brand/productos/` un logo por producto.
- `public/assets/shots/` capturas reales de los productos (datos de demostración).
- `public/icons/`, `favicon.ico`, `manifest.webmanifest`: iconos.
- Formulario de contacto: FormSubmit → **admin@iskonex.com** (ya activado). Si falla, ofrece el correo directo.
- `wrangler.jsonc`: no cambiar el `name`. En Cloudflare el Worker que publica este sitio y tiene el dominio `iskonex.com` se llama `portafolio` (Workers Builds: `portafolio`).

Probar en local: `cd public && python3 -m http.server 8765` (no aplica `_headers`; para probar la política de seguridad hace falta un servidor que la envíe).

## Productos y direcciones
Projex (antes Scrum) `scrum.iskonex.com` · Vértice `vertice.iskonex.com` (demo `demovertice.iskonex.com`) ·
Hotelex (antes Booking) `booking.iskonex.com` (pasará a `hotelex.iskonex.com`) · TechOps `techops.iskonex.com` ·
RedNexo `rednexo.iskonex.com` · CodeKid `codekid.iscosanchez.com` · Teclex (antes Teclea) `teclea.iscosanchez.com` (cambiará a `teclex.iskonex.com`). **No se muestran en la web** (decisión 29/11/2026): Soporte y Proyectos (internos, no se venden), MotorTrack (retirado por ahora) y Nexora (sin terminar). Sus logos siguen en `public/brand/productos/` para cuando se publiquen.

## Marca
Colores `#08BDFF` `#0A7CFB` `#0B3FD0`, tinta `#050B14`, noche `#071226`. Tipografía Archivo + JetBrains Mono. Formato de logo de producto: «Nombre by ISKONEX» (Vértice y Hotelex ya lo usan).
Con logo nuevo «by ISKONEX» (los 7 de la web): Vértice, Hotelex, Teclex, CodeKid, Projex (antes Scrum), TechOps y RedNexo. Cada logo tiene versión clara y blanca (`-logo-color` / `-logo-blanco`); en modo oscuro las tarjetas son oscuras y usan la blanca. Los logos de formato anterior (`ISKONEX_*_horizontal_*.svg`) ya no se usan en la web.

## Capturas (public/assets/shots)
Son capturas reales de cada plataforma en demostración. **Se les reemplazó el logo y el nombre viejos por los nuevos** (edición de imagen) mientras cada aplicación completa su actualización; cuando una app ya muestre su logo nuevo, conviene volver a capturarla. Teclex y CodeKid se capturaron en modo demostración local. TechOps no tiene capturas todavía (exige inicio de sesión): pendiente.
