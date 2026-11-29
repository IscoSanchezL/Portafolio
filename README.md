# ISKONEX · portal corporativo (iskonex.com)

Sitio estático multipágina, **generado** con un script sin dependencias. GitHub → Cloudflare Workers Builds (Worker `portafolio`, que tiene el dominio `iskonex.com`; no cambiar el `name` de `wrangler.jsonc`).
Despliegue: ninguno de compilación en Cloudflare; el HTML generado ya está en `public/` y se sube con el commit. Comando de implementación: `npx wrangler deploy`.

## Cómo se edita
1. Cambia el contenido en **`data/site.mjs`** (productos, menú, pilares, beneficios, textos oficiales, preguntas frecuentes, **direcciones de cada producto**).
2. Ejecuta `node scripts/generar.mjs`: regenera `public/` (`/`, `/productos/`, `/productos/<slug>/` ×6, `/empresa/`, `/soporte/`, `/contacto/`, `/privacidad.html`, `/404.html`, `sitemap.xml`, `_redirects`).
3. Haz commit de `data/` y `public/` juntos. No edites a mano los HTML de `public/`: se sobrescriben.

La política de privacidad vive en `data/privacidad.html`. `calidad.html` redirige a `/empresa/#politica-de-calidad` (`_redirects`).

## Reglas
- **Política de seguridad estricta** (`public/_headers`): nada de `<style>`, `<script>` ni `style=""` dentro de las páginas. Estilos en `public/css/`, scripts en `public/js/`.
- Los logos se muestran con su proporción real (con `width`/`height`); no deformarlos.
- No inventar funciones, capturas, centro de ayuda ni redes sociales: lo que no existe se marca «En preparación».
- Modo claro por defecto; el botón alterna claro/oscuro y recuerda la elección (`public/js/tema.js`).
- Formulario de contacto: FormSubmit → `admin@iskonex.com`. **Estado: sin verificar.** FormSubmit exige confirmar una vez un correo de activación y desde el entorno de desarrollo no se pudo probar un envío real. Solo se muestra «Mensaje enviado» si el servicio confirma de forma explícita; en cualquier otro caso se ofrece el correo directo. Ver el informe de formularios para la solución definitiva.

## Productos (6) y direcciones
Vértice · Hotelex (antes Booking) · Teclex (antes Teclea) · CodeKid · Projex (antes Scrum) · RedNexo. Las direcciones actuales están en `data/site.mjs`; cambiarán a `hotelex.`, `teclex.` y `codekid.iskonex.com` cuando existan (se cambian en un solo lugar y se regenera).
Fuera de la web por decisión del 29/11/2026: Soporte y Proyectos (internos), TechOps (sin capturas/decisión pendiente), MotorTrack y Nexora. Sus logos siguen en `public/brand/productos/`.

## Marca
Colores `#08BDFF` `#0A7CFB` `#0B3FD0`, tinta `#050B14`, noche `#071226`. Tipografía Archivo + JetBrains Mono. Logos de producto en `public/brand/productos/` (`-logo-color` y `-logo-blanco`).

## Capturas (`public/assets/shots`)
Capturas reales de cada plataforma en demostración. **Se les reemplazó el logo y el nombre viejos por los nuevos** (edición de imagen) mientras cada aplicación completa su actualización; conviene volver a capturarlas cuando las apps muestren su logo nuevo.
