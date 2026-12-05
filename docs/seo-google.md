# Google: Search Console y Perfil de Empresa

## 1. Google Search Console (iskonex.com)
1. Entrar a https://search.google.com/search-console con la cuenta de Google de la empresa.
2. «Agregar propiedad» → elegir **Dominio** (no «Prefijo de URL») → escribir `iskonex.com` → Continuar.
3. Google muestra un registro TXT que empieza por `google-site-verification=`. Copiarlo.
4. En Cloudflare: iskonex.com → DNS → Registros → «Agregar registro»:
   - Tipo: `TXT` · Nombre: `@` · Contenido: el texto copiado · TTL: Automático → Guardar.
5. Volver a Search Console y pulsar **Verificar** (si falla, esperar 10–30 minutos y repetir).
6. Menú «Sitemaps» → escribir `sitemap.xml` → Enviar. Debe quedar «Correcto».
7. «Inspección de URLs» → pegar `https://iskonex.com/` → «Solicitar indexación». Repetir con las páginas más importantes:
   `/productos/vertice/`, `/productos/hotelex/`, `/soluciones/`, `/productos/vertice/ferreteria/`, `/productos/vertice/drogueria/`.
8. A los 3–7 días revisar «Rendimiento» (qué búsquedas muestran la web) y «Páginas» (qué está indexado y qué no).
9. «Mejoras» / «Resultados enriquecidos»: comprobar que no haya errores en los datos estructurados.

Prueba opcional de los datos estructurados: https://search.google.com/test/rich-results con cada URL.

## 2. Perfil de Empresa en Google (Google Maps)
1. Entrar a https://business.google.com → «Administrar ahora».
2. Nombre: `ISKONEX` · Categoría: «Empresa de software» (o «Desarrollador de software»).
3. Si no se atiende público en un local: marcar que no hay ubicación para clientes e indicar la zona de servicio (ciudad o Colombia).
4. Agregar web `https://iskonex.com`, horario, logo, foto de portada y descripción (texto de «Quiénes somos»).
5. Verificar el perfil por el método que ofrezca Google (correo, llamada, video o postal).
6. Pedir reseñas a los clientes piloto con el enlace «Pedir reseñas» del perfil.

## 3. Constancia
- Revisar Search Console una vez por semana.
- Publicar contenido útil con regularidad (guías por tipo de negocio).
- Conseguir enlaces desde sitios serios: directorios de software, gremios, redes sociales de la empresa.
- Los resultados se ven en 3 a 6 meses. Nadie puede garantizar el primer lugar.
