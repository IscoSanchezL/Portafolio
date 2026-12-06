# ISKONEX · portal corporativo (iskonex.com)

Sitio estático multipágina, **generado** con un script sin dependencias. GitHub → Cloudflare Workers Builds (Worker `portafolio`, que tiene el dominio `iskonex.com`; no cambiar el `name` de `wrangler.jsonc`).
Despliegue: ninguno de compilación en Cloudflare; el HTML generado ya está en `public/` y se sube con el commit. Comando de implementación: `npx wrangler deploy`.

## Cómo se edita
1. Cambia el contenido en **`data/site.mjs`** (productos, menú, pilares, beneficios, textos oficiales, preguntas frecuentes, **direcciones de cada producto**).
2. Ejecuta `node scripts/generar.mjs`: regenera `public/` (`/`, `/productos/`, `/productos/<slug>/` ×6, `/empresa/`, `/soporte/`, `/contacto/`, `/demostracion/`, `/privacidad.html`, `/404.html`, `sitemap.xml`, `_redirects`).
3. Haz commit de `data/` y `public/` juntos. No edites a mano los HTML de `public/`: se sobrescriben.

La política de privacidad vive en `data/privacidad.html`. `calidad.html` redirige a `/empresa/#politica-de-calidad` (`_redirects`).

## Reglas
- **Política de seguridad estricta** (`public/_headers`): nada de `<style>`, `<script>` ni `style=""` dentro de las páginas. Estilos en `public/css/`, scripts en `public/js/`.
- Los logos se muestran con su proporción real (con `width`/`height`); no deformarlos.
- No inventar funciones, capturas, centro de ayuda ni redes sociales: lo que no existe se marca «En preparación».
- Modo claro por defecto; el botón alterna claro/oscuro y recuerda la elección (`public/js/tema.js`).
- Formularios (FormSubmit → `admin@iskonex.com`): **Contacto** (`/contacto/`, preguntas e inquietudes; asunto «Contacto · [tema]»), **Solicitar demostración** (`/demostracion/`; asunto «Solicitud de demostración · [producto]») y el contacto rápido de la portada. FormSubmit quedó activado y el propietario confirmó la llegada de un mensaje de prueba el 29/11/2026; las tres variantes se probaron aquí solo con respuestas simuladas del servicio. Solo se muestra «enviado» si el servicio confirma de forma explícita; si no, se ofrece el correo directo. Los enlaces antiguos `/contacto/?demo=…` redirigen a `/demostracion/?producto=…`.

## Productos (6) y direcciones
Vértice · Hotelex (antes Booking) · Teclex (antes Teclea) · CodeKid · Projex (antes Scrum) · RedNexo. Las direcciones actuales están en `data/site.mjs`; cambiarán a `hotelex.`, `teclex.` y `codekid.iskonex.com` cuando existan (se cambian en un solo lugar y se regenera).
Fuera de la web por decisión del 29/11/2026: Soporte y Proyectos (internos), TechOps (sin capturas/decisión pendiente), MotorTrack y Nexora. Sus logos siguen en `public/brand/productos/`.

## Marca
Colores `#08BDFF` `#0A7CFB` `#0B3FD0`, tinta `#050B14`, noche `#071226`. Tipografía Archivo + JetBrains Mono. Logos de producto en `public/brand/productos/` (`-logo-color` y `-logo-blanco`).

## Capturas (`public/assets/shots`)
Capturas reales de cada plataforma en demostración. **Se les reemplazó el logo y el nombre viejos por los nuevos** (edición de imagen) mientras cada aplicación completa su actualización; conviene volver a capturarlas cuando las apps muestren su logo nuevo.

**Privacidad en capturas:** ninguna captura publicada puede mostrar nombres reales de estudiantes, sus comentarios ni logos de colegios o clientes. En la captura de RedNexo (`rednexo-panel.webp`, `rednexo-inicio.webp`) los nombres y el comentario de la derecha se reemplazaron por datos inventados, se borró la etiqueta bajo el nodo y se retiró el logo del colegio; las iniciales de los círculos se dejaron porque no identifican a nadie.

**Caché:** `/assets/*` se guarda un año (`immutable`). Si se cambia una imagen o un clip ya publicado, hay que darle **otro nombre de archivo**; con el mismo nombre, quien ya lo vio seguiría viendo el anterior.

**Clips (`public/assets/clips`):** un producto puede tener un clip corto en su portada (sexto valor de su primera captura en `data/site.mjs`). Se genera a partir de la captura (sin servicios externos), en WebM y MP4, sin sonido y en bucle; la captura sirve de imagen previa. Con «reducir movimiento» el clip queda quieto y fuera de pantalla se pausa. Hoy solo RedNexo tiene clip.

## Efectos visuales y tipografías propias
- Efectos (mejora progresiva): `public/css/efectos.css` y `public/js/efectos.js`, más el cambio de tema con círculo en `public/js/tema.js`. Incluyen aparición al hacer scroll, red de conexiones en la portada, foco de luz e inclinación suave en tarjetas, barra de progreso, barra compacta al bajar, cifras que cuentan y transición suave entre páginas.
- Respetan «reducir movimiento», no dependen de JavaScript para mostrar contenido, se pausan fuera de pantalla y se ocultan al imprimir. Cumplen la política de contenido (solo archivos externos).
- Para quitarlos todos: borrar esos dos archivos y sus dos líneas en `scripts/generar.mjs`, y regenerar con `node scripts/generar.mjs`.
- Tipografías Archivo y JetBrains Mono ahora se sirven desde `public/fonts/` (licencia OFL). Ya no se piden a Google, y la política de contenido quedó más estricta.

## Soluciones por sector y franja de confianza
- Sectores en `data/site.mjs` (`SECTORES`): cada uno agrupa productos existentes y genera `/soluciones/{sector}/`. Para agregar un sector, añadir una entrada.
- Franja «Seguridad y confianza» (`CONFIANZA`): solo afirmaciones verdaderas para todos los productos. No agregar sellos o certificaciones que no se tengan.

## Servicio de páginas web (`/paginas-web/`)
Además de los productos, ISKONEX ofrece el diseño y la construcción de páginas web con módulo de administración de imágenes y textos. El contenido está en `PAGINAS_WEB` (`data/site.mjs`): sin precios, plazos ni clientes inventados; el precio se da en una propuesta. La página tiene su propio formulario (`formulario({ tipo: 'web' })`, asunto «Propuesta de página web · …»), una franja en el inicio, un enlace en el menú y en el pie, y la opción «Diseño de una página web» en el formulario de contacto. Las imágenes son capturas reales de nuestros productos (`escaparateWeb()`); no hay maquetas ni animaciones. Fotos de paisajismo u otras imágenes del servicio: pendientes de que el usuario las entregue (no se pudieron descargar bancos de imágenes desde el entorno de trabajo).

**Fotografías (`public/assets/fotos`):** paisajes entregados por el usuario para la galería de `/paginas-web/`, en WebP de 960 y 1920 px de ancho (Full HD) con `srcset`. Antes de venderlos como parte del servicio, el usuario debe confirmar que tiene derecho de uso comercial de cada foto. La foto del lago con cisnes medía solo 740 px de ancho y no se usó (no llega a Full HD).

## Seguridad
- Encabezados en `public/_headers`: política de contenido estricta (solo archivos propios y FormSubmit), HSTS, aislamiento de ventana, sin marcos, permisos del navegador desactivados.
- Sin `innerHTML` con datos del usuario; los campos del formulario tienen longitud máxima y trampa para robots (`_honey`).
- `public/.well-known/security.txt` indica a quién reportar fallas. Renovar la fecha `Expires` antes de que venza.
- Nunca publicar números personales ni claves: WhatsApp usa un enlace corto de WhatsApp Business.
