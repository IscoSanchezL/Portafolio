// Contenido único del portal de ISKONEX. Para agregar un producto: añadir una entrada a PRODUCTOS (y su logo en public/brand/productos/).
// Todo lo que aquí se afirma debe estar respaldado por el repositorio del producto; si falta información, déjese vacío o «en preparación».

export const SITIO = {
  url: 'https://iskonex.com',
  correo: 'admin@iskonex.com',
  // WhatsApp: se muestra solo el usuario. «enlace» queda vacío hasta tener un enlace corto de WhatsApp Business (wa.me/message/...)
  // que no exponga el número; cuando exista, se activan el enlace y el botón flotante.
  whatsapp: { usuario: '@iskonex', enlace: 'https://wa.me/message/G2TOZHCZ5F3PM1' },
  eslogan: 'Conecta equipos. Impulsa resultados.',
  lema: 'Conecta equipos. Impulsa resultados.',
};

/** Direcciones de los productos. Cambiar aquí cuando cambie un dominio. */
export const PRODUCTOS = [
  {
    slug: 'vertice', nombre: 'Vértice', categoria: 'Gestión comercial',
    logo: { color: '/brand/productos/vertice-logo-color.svg', blanco: '/brand/productos/vertice-logo-blanco.svg' },
    breve: 'Ventas, inventario, cajas y operación de almacenes y tiendas de toda índole, con sucursales y roles.',
    titular: 'Vende, controla tu inventario y cuadra tu caja en un solo sistema.',
    propuesta: 'Vértice by ISKONEX es el software para administrar tiendas y almacenes de toda índole: sabes qué tienes en cada sucursal, vendes en caja, cuadras el efectivo al cierre y consultas cómo va el negocio. Un solo producto atiende a muchos negocios y cada uno queda aislado de los demás.',
    entrar: { texto: 'Entrar a Vértice', url: 'https://vertice.iskonex.com' },
    demo: { texto: 'Probar el demo', url: 'https://demovertice.iskonex.com' },
    problemas: [
      ['No saber cuánto hay en cada sucursal', 'Existencias por sucursal, con entradas, traslados y ajustes que dejan registro de qué se movió, quién lo hizo y cuándo.'],
      ['Cajas que no cuadran al cierre', 'La caja se abre con un efectivo inicial y se cierra con arqueo: ves el efectivo esperado, cuentas y, si hay diferencia, se explica.'],
      ['Costos y datos a la vista de quien no debe verlos', 'Cada rol ve solo lo que necesita: el cajero no ve los costos y el contador solo consulta.'],
    ],
    negocios: {
      intro: 'Al crear el negocio eliges su tipo y Vértice ajusta los campos del producto y los controles.',
      items: [
        ['Ropa y calzado', 'Marca, temporada, género y material, con variantes por talla y color.'],
        ['Ferretería y materiales', 'Medida o especificación, material y referencia del proveedor, con variantes por medida y acabado.'],
        ['Tienda de barrio y supermercado', 'Presentación y referencia del proveedor, control de lote y vencimiento y productos que se venden por peso.'],
        ['Droguería', 'Laboratorio, principio activo, concentración y registro sanitario, con lote, vencimiento y venta con fórmula médica.'],
        ['Tecnología y repuestos', 'Marca, modelo y especificaciones, con serial por unidad y control de garantía.'],
        ['Otros negocios', 'Si tu negocio no encaja en uno de estos tipos, puedes usarlo sin tipo definido: productos con o sin variantes, unidades de medida, IVA y códigos de barras.'],
      ],
    },
    modulos: [
      ['Catálogo', [
        'Productos con o sin variantes (talla, color, medida)',
        'Unidades de medida, con decimales en peso, longitud y volumen',
        'IVA incluido en el precio (0, 5 o 19 %)',
        'Código de barras y etiquetas imprimibles',
        'Importación del catálogo desde Excel o CSV',
      ]],
      ['Inventario', [
        'Existencias por sucursal, con alertas de inventario bajo',
        'Entradas de mercancía, con proveedor',
        'Traslados entre sucursales',
        'Ajustes con motivo: merma, daño, pérdida, vencimiento o corrección',
        'Lotes con vencimiento y seriales con garantía',
        'Historial de movimientos de inventario',
      ]],
      ['Ventas y caja', [
        'Apertura de caja con efectivo inicial',
        'Cobro con escáner de código de barras y descuentos',
        'Efectivo, tarjeta débito, tarjeta crédito, transferencia o fiado, con pago repartido',
        'Ventas en espera y teclado numérico en pantalla',
        'Comprobante de venta imprimible (no es factura electrónica)',
        'Anulación de ventas con registro de quién, cuándo y por qué',
        'Retiros, gastos e ingresos de efectivo del turno',
        'Arqueo y cierre de caja, imprimible',
      ]],
      ['Clientes y proveedores', [
        'Clientes y cuentas por cobrar (fiado), con abonos e historial',
        'Proveedores y vista de lo que hay que pedir, agrupada por proveedor',
      ]],
      ['Reportes', [
        'Ventas, ticket promedio, utilidad estimada, descuentos y anulaciones',
        'Por medio de pago, por día, por producto y por cajero',
        'Inventario valorizado y cuentas por cobrar',
        'Descarga en CSV',
      ]],
      ['Equipo y acceso', [
        'Roles de propietario, gerente, bodeguero, cajero y contador',
        'Ingreso con cuenta de Google, sin contraseñas nuevas',
        'Cada negocio aislado de los demás',
        'Desde el navegador, en computador y celular, y se instala como aplicación',
      ]],
    ],
    beneficios: [
      ['Control real del inventario', 'Sabes qué hay, en qué sucursal y qué se movió.'],
      ['Cajas más claras', 'El cierre muestra el efectivo esperado, lo que contaste y la diferencia.'],
      ['Cada rol, lo que necesita', 'Propietario, gerente, bodeguero, cajero y contador ven y hacen solo lo que su rol permite.'],
      ['Se adapta a tu negocio', 'Eliges el tipo de negocio y el catálogo se ajusta. Empiezas con una sucursal y una caja y agregas más cuando lo necesites.'],
    ],
    pasos: {
      titulo: 'De cero a tu primera venta',
      intro: 'Así se ve el arranque de un negocio nuevo en Vértice.',
      items: [
        ['Crea tus sucursales y cajas', 'Cada sucursal lleva su propio inventario y cada caja, un turno abierto a la vez.'],
        ['Invita a tu equipo', 'Cada persona entra con su cuenta de Google y su rol.'],
        ['Carga tu catálogo', 'Crea los productos uno por uno o impórtalos desde Excel, y registra la mercancía que llega.'],
        ['Abre caja y vende', 'Cobra con el medio de pago que corresponda; si es en efectivo, ves el cambio.'],
        ['Cierra la caja', 'Cuenta el efectivo y revisa la diferencia con lo esperado.'],
      ],
    },
    capturas: [
      ['vertice-cobro', 'vértice · cobro', 'Pantalla de cobro con descuento, cliente y medios de pago', 1280, 800],
      ['vertice-cierre', 'vértice · cierre de caja', 'Cierre de caja con el total por medio de pago y el efectivo esperado', 1280, 800],
      ['vertice-existencias', 'vértice · existencias', 'Existencias por sucursal con alertas de inventario bajo y vencimientos', 1280, 800],
      ['vertice-catalogo', 'vértice · catálogo', 'Lista de productos con búsqueda, categorías y acciones', 1280, 800],
      ['vertice-importar', 'vértice · importar desde Excel', 'Importación del catálogo desde Excel o CSV', 1280, 800],
      ['vertice-traslados', 'vértice · traslados', 'Traslado de mercancía entre sucursales', 1280, 800],
      ['vertice-reportes', 'vértice · reportes', 'Reportes de ventas, ticket promedio y utilidad estimada', 1280, 800],
      ['vertice-movimientos', 'vértice · movimientos', 'Historial de movimientos de inventario', 1280, 800],
    ],
    faq: [
      ['¿Para qué tipo de negocio sirve?', 'Para tiendas y almacenes: ropa y calzado, ferretería, tienda de barrio o supermercado, droguería y tecnología. También puedes usarlo sin tipo definido.'],
      ['¿Emite factura electrónica?', 'Por ahora no. El comprobante de venta dice que no es factura electrónica. Si tu negocio está obligado a facturar, debes emitir la factura por otro medio. La facturación electrónica requiere un proveedor tecnológico y se evaluará más adelante.'],
      ['¿Se conecta con el datáfono?', 'Por ahora no: el cajero registra el medio de pago y, si quiere, la referencia del comprobante.'],
      ['¿Puedo vender sin conexión a internet?', 'Todavía no. Para registrar ventas se necesita conexión.'],
      ['¿Sirve para varias sucursales y cajas?', 'Sí. Cada sucursal tiene su inventario y sus cajas, y el propietario y el gerente ven el conjunto.'],
      ['¿Puedo cargar mis productos desde Excel?', 'Sí. Descargas una plantilla, la llenas con tu catálogo y la subes o pegas las filas.'],
      ['¿Funciona con lector de código de barras?', 'Está pensado para lectores USB que escriben el código como si fuera un teclado: el cobro, las entradas, los ajustes y los traslados tienen un campo de escáner que busca por código de barras. También puedes imprimir etiquetas con código de barras.'],
      ['¿Qué pasa con la información de mi negocio?', 'Cada negocio queda aislado de los demás por reglas de seguridad y cada persona ve solo lo que su rol permite. El equipo de ISKONEX accede a los datos de un negocio solo con la aprobación de su propietario, y cada acceso queda en una bitácora.'],
      ['¿Cuánto cuesta?', 'Depende del tamaño del negocio: sucursales, cajas y personas del equipo. Solicita una demostración y te enviamos una propuesta.'],
      ['¿Cómo lo pruebo?', 'Hay un entorno de demostración para recorrerlo con tu equipo. Pídelo con el botón de demostración.'],
    ],
  },
  {
    slug: 'hotelex', nombre: 'Hotelex', categoria: 'Gestión hotelera',
    logo: { color: '/brand/productos/hotelex-logo-color.webp', blanco: '/brand/productos/hotelex-logo-blanco.webp' },
    breve: 'Reservas, habitaciones, huéspedes, recepción y operación de alojamiento, con web pública de reservas.',
    titular: 'Reserva directa y operación del hotel en un solo sistema.',
    propuesta: 'Hotelex by ISKONEX reúne dos caras de un mismo sistema: una web pública donde el huésped consulta la disponibilidad en tiempo real y solicita su reserva, y un panel interno con todo lo que el hotel necesita para operar cada día.',
    entrar: { texto: 'Acceso del personal', url: 'https://booking.iskonex.com/admin/' },
    demo: { texto: 'Ver el hotel demo', url: 'https://booking.iskonex.com' },
    problemas: [
      ['Reservas repartidas en mensajes y cuadernos', 'Solicitudes web, reservas y calendario por habitación en un solo lugar.'],
      ['Recepción, limpieza y mantenimiento sin coordinación', 'Housekeeping y órdenes de mantenimiento con seguimiento por tarea.'],
      ['Inventarios y restaurante sin control', 'Almacenes, compras y requisiciones, y punto de venta para restaurante y bar.'],
    ],
    funciones: [
      'Web pública con disponibilidad en tiempo real y solicitud de reserva',
      'El huésped consulta o cancela su reserva con un código',
      'Reservas, calendario por habitación y solicitudes web',
      'Recepción, huéspedes, folios y pagos',
      'Housekeeping, mantenimiento y objetos perdidos',
      'Inventarios y almacenes: traslados, conteos, compras y requisiciones',
      'Restaurante y bar: punto de venta, cocina y barra, caja, menú con recetas y minibar',
      'Personalización de la web: fotos, textos, redes y color',
      'Reportes, usuarios por rol y registro de auditoría',
    ],
    beneficios: [
      ['Reserva directa', 'El huésped reserva en la web propia del hotel, sin intermediarios.'],
      ['Operación coordinada', 'Recepción, limpieza, mantenimiento y restaurante comparten la misma información.'],
      ['Cada hotel, su propia instalación', 'Los datos de un hotel no se mezclan con los de otro.'],
      ['Acceso por roles', 'Cada persona del personal ve solo lo que su rol le permite.'],
    ],
    capturas: [
      ['booking-panel', 'hotelex · panel', 'Panel del hotel con ocupación, llegadas y estado de habitaciones'],
      ['booking-calendario', 'hotelex · calendario', 'Calendario de ocupación por habitación'],
      ['booking-habitaciones', 'hotelex · habitaciones', 'Mapa de habitaciones con su estado'],
    ],
    faq: [
      ['¿Cobra pagos en línea?', 'No. El huésped solicita la reserva en la web y paga en el hotel.'],
      ['¿Cada hotel tiene su propia instalación?', 'Sí. Cada hotel funciona con su propia instalación y sus propios datos.'],
      ['¿Emite factura electrónica?', 'Aún no: la integración con un proveedor tecnológico está en evaluación.'],
      ['¿Puedo personalizar la web de reservas?', 'Sí: fotos, textos, redes y color, desde el panel.'],
      ['¿Cómo lo pruebo?', 'Hay un hotel de demostración para recorrer el sitio y el panel.'],
    ],
  },
  {
    slug: 'teclex', nombre: 'Teclex', categoria: 'Educación y mecanografía',
    logo: { color: '/brand/productos/teclex-logo-color.webp', blanco: '/brand/productos/teclex-logo-blanco.webp' },
    breve: 'Plataforma educativa para desarrollar velocidad, precisión y habilidades de escritura con ejercicios interactivos de teclado.',
    titular: 'Aprender a teclear, jugando.',
    propuesta: 'Teclex by ISKONEX es una plataforma de mecanografía en español, pensada para primaria: lecciones por mundos, juegos y medallas para el estudiante, y clases y paneles de seguimiento para el docente.',
    entrar: { texto: 'Abrir Teclex', url: 'https://teclea.iscosanchez.com' },
    demo: null,
    problemas: [
      ['Aprender a teclear sin método', 'Un recorrido ordenado de lecciones que construye la memoria muscular paso a paso.'],
      ['Estudiantes que se aburren', 'Mundos, minijuegos, duelos en vivo con compañeros, medallas, retos diarios y una tienda con monedas ganadas.'],
      ['Docentes sin visibilidad del progreso', 'Clases con código, tareas con entrega automática y reportes por estudiante.'],
    ],
    funciones: [
      '144 lecciones en 10 mundos',
      'Teclado virtual y guía de manos mientras se escribe',
      'Refuerzo adaptativo y práctica libre',
      '8 minijuegos de práctica',
      'Duelos en vivo: retar a compañeros de la clase que están en línea',
      'Puntos de experiencia, monedas, racha, medallas, retos diarios y avatar',
      'Clases con código y QR, y alumnos con usuario y PIN (tarjetas imprimibles)',
      'Tareas con entrega automática y mapa de calor del grupo',
      'Resumen del progreso, exportación a CSV, boletín y certificados',
      'Español e inglés',
    ],
    beneficios: [
      ['Aprendizaje progresivo', 'Cada mundo prepara el siguiente.'],
      ['Motivación sostenida', 'Juegos, medallas, retos y duelos con compañeros mantienen el interés.'],
      ['Seguimiento para docentes', 'Se ve quién avanza y quién necesita refuerzo.'],
      ['Sin anuncios ni rastreadores', 'La plataforma no usa analítica ni publicidad.'],
    ],
    capturas: [
      ['teclex-inicio', 'teclex · inicio', 'Inicio de Teclex con la siguiente lección, la racha y el mapa de aventura', 1600, 802],
      ['teclex-aprende', 'teclex · aprende', 'Curso de Teclex con los mundos y las lecciones', 1340, 893],
      ['teclex-tienda', 'teclex · tienda', 'Tienda de Teclex para elegir y vestir la mascota', 1087, 807],
      ['teclex-perfil', 'teclex · perfil', 'Perfil del estudiante con su avatar, su cuarto y la apariencia', 1436, 894],
    ],
    faq: [
      ['¿Para qué edades es?', 'Está pensada para primaria, de segundo a sexto grado.'],
      ['¿Los estudiantes necesitan correo electrónico?', 'No. Entran con el usuario y el PIN que les entrega el docente.'],
      ['¿Tiene publicidad?', 'No. No usa anuncios, analítica ni rastreadores.'],
      ['¿Funciona sin conexión?', 'Sí. Guarda lo necesario en el dispositivo y sincroniza el progreso al volver la conexión.'],
      ['¿En qué idiomas está?', 'En español e inglés.'],
    ],
  },
  {
    slug: 'codekid', nombre: 'CodeKid', categoria: 'Educación tecnológica',
    logo: { color: '/brand/productos/codekid-logo-color.webp', blanco: '/brand/productos/codekid-logo-blanco.webp' },
    breve: 'Aprendizaje por juegos, mundos y desafíos para desarrollar el pensamiento lógico y las habilidades de programación.',
    titular: 'Programar se aprende jugando.',
    propuesta: 'CodeKid by ISKONEX es una plataforma web para estudiantes de 7 a 16 años. El alumno empieza moviendo un personaje con bloques visuales y llega a escribir código real en JavaScript y Python, avanzando por un mapa de aventura de 10 niveles.',
    entrar: { texto: 'Abrir CodeKid', url: 'https://codekid.iscosanchez.com' },
    demo: null,
    problemas: [
      ['La programación parece difícil', 'Se empieza con bloques visuales y retos cortos que se superan jugando.'],
      ['No hay un camino claro de aprendizaje', 'Diez niveles ordenados: de las secuencias a los proyectos finales.'],
      ['El docente no ve el avance', 'Aulas con código propio y un panel de progreso por estudiante.'],
    ],
    funciones: [
      'Mapa de aventura de 10 niveles con retos progresivos',
      'Ruta: secuencias, bucles, condicionales, funciones, variables, listas, lógica avanzada, de bloques a texto, JavaScript y Python, y proyectos finales',
      'Editor de bloques y editor de código',
      'Monedas que se ganan al superar retos y tienda de trajes',
      'Avatar personalizable',
      'Acceso por clase: código de la clase, nombre del alumno y clave opcional',
      'Panel de progreso para docentes',
    ],
    beneficios: [
      ['Del juego al código real', 'Los niveles 8 y 9 pasan de los bloques al texto.'],
      ['Pensamiento lógico', 'Cada nivel trabaja un concepto de programación.'],
      ['Fácil para el aula', 'El docente crea la clase y los alumnos entran con su código.'],
      ['Sin publicidad', 'Está diseñada para menores de edad.'],
    ],
    capturas: [
      ['codekid-mapa', 'codekid · mapa de aventura', 'Mapa de aventura del nivel 1 con cinco retos'],
      ['codekid-reto', 'codekid · reto con bloques', 'Reto con bloques para llevar al robot hasta la bandera'],
      ['codekid-avatar', 'codekid · laboratorio de avatar', 'Laboratorio para personalizar al robot'],
    ],
    faq: [
      ['¿Qué edades cubre?', 'De 7 a 16 años, desde segundo de primaria hasta tercero de secundaria.'],
      ['¿Aprenden código real?', 'Sí. En los niveles 8 y 9 se pasa de los bloques a JavaScript y Python.'],
      ['¿Los alumnos necesitan correo electrónico?', 'No. Entran con el código de su clase, su nombre y la clave que defina el docente.'],
      ['¿Tiene publicidad?', 'No. Está diseñada para menores y no muestra publicidad.'],
    ],
  },
  {
    slug: 'projex', nombre: 'Projex', categoria: 'Gestión ágil de proyectos',
    logo: { color: '/brand/productos/projex-logo-color.webp', blanco: '/brand/productos/projex-logo-blanco.webp' },
    breve: 'Gestión de proyectos empresariales con Scrum: equipos organizados, sprints planificados y progreso bajo control.',
    titular: 'Equipos alineados. Sprints bajo control.',
    propuesta: 'Projex by ISKONEX es el software para gestionar proyectos con la metodología Scrum: del Product Backlog al sprint, con el equipo alineado, las actividades a la vista y el progreso siempre medible.',
    entrar: { texto: 'Abrir Projex', url: 'https://scrum.iskonex.com' },
    demo: null,
    problemas: [
      ['Trabajo disperso en hojas y mensajes', 'Un solo tablero con las actividades, sus estados y sus responsables.'],
      ['Sprints difíciles de planificar', 'Product Backlog priorizado, Sprint Backlog por iteración y capacidad del equipo.'],
      ['No saber cómo va el proyecto', 'Burndown, velocidad del equipo y retrospectivas para mejorar cada ciclo.'],
    ],
    funciones: [
      'Tablero por carriles y épicas, con estados, bloqueos y responsables',
      'Product Backlog con prioridad, puntos y estimación',
      'Sprint Backlog, planificación y cierre de sprints',
      'Agenda de eventos de Scrum y retrospectiva',
      'Burndown y velocidad del equipo',
      'Guía de Scrum dentro de la herramienta',
      'Roles (administrador, Product Owner, Scrum Master y equipo) e invitaciones',
      'Varias empresas y proyectos',
      'Respaldos del proyecto: exportar e importar',
    ],
    beneficios: [
      ['Visibilidad', 'Todo el equipo ve qué se hace, quién lo hace y cuánto falta.'],
      ['Agilidad', 'Ciclos cortos y retrospectivas para mejorar continuamente.'],
      ['Colaboración', 'Roles claros para administradores, Product Owner, Scrum Master y equipo.'],
      ['Resultados medibles', 'Burndown y velocidad muestran el avance real.'],
    ],
    capturas: [
      ['scrum-tablero', 'projex · tablero', 'Tablero Scrum con carriles por épica y columnas de estado'],
      ['scrum-backlog', 'projex · product backlog', 'Product Backlog con prioridad, puntos y estado'],
      ['scrum-sprints', 'projex · sprints', 'Lista de sprints con velocidad del equipo'],
    ],
    faq: [
      ['¿Necesito saber Scrum para usarlo?', 'No. La herramienta incluye una guía de Scrum para consultar mientras se trabaja.'],
      ['¿Puedo manejar varios proyectos y empresas?', 'Sí. Cada empresa y cada proyecto tienen sus propios miembros y roles.'],
      ['¿Puedo sacar una copia de mis datos?', 'Sí. Se pueden exportar e importar respaldos completos del proyecto.'],
      ['¿Cómo entra el equipo?', 'Con su cuenta de Google, tras ser invitado por un administrador.'],
    ],
  },
  {
    slug: 'rednexo', nombre: 'RedNexo', categoria: 'Redes de relaciones escolares',
    logo: { color: '/brand/productos/rednexo-logo-color.webp', blanco: '/brand/productos/rednexo-logo-blanco.webp' },
    breve: 'Test sociométrico y sociograma en línea para colegios: de la encuesta al mapa del grupo y al reporte, sin hojas de cálculo.',
    titular: 'Entiende las conexiones dentro de cada grupo.',
    propuesta: 'RedNexo by ISKONEX convierte las encuestas entre estudiantes en un sociograma interactivo de cada grupo. Ayuda al equipo psicosocial del colegio a ver quién lidera, quién queda aislado y dónde conviene intervenir, sin digitar respuestas ni dibujar el sociograma a mano.',
    entrar: { texto: 'Abrir RedNexo', url: 'https://rednexo.iskonex.com' },
    demo: null,
    problemas: [
      ['Relaciones del grupo difíciles de ver', 'Un sociograma interactivo y una matriz sociométrica muestran las conexiones.'],
      ['Encuestas manuales', 'Encuestas con enlace público por colegio que los estudiantes responden desde cualquier dispositivo.'],
      ['Informes que toman horas', 'Reportes por grupo y por estudiante, listos para exportar.'],
    ],
    funciones: [
      'Sociograma interactivo con conexiones positivas, neutras y negativas',
      'Matriz sociométrica y ranking de conexiones',
      'Ficha por estudiante: elecciones, recibidas, recíprocas y los índices de aceptación y rechazo',
      'Constructor de encuestas con enlace público por colegio',
      'Grupos y estudiantes, con importación masiva',
      'Reportes por grupo y por estudiante, exportables',
      'Varios colegios, cada uno con sus datos aislados',
      'Roles por colegio: administrador, psicólogo y lectura',
      'Registro de actividad y exportación de los datos del colegio',
    ],
    beneficios: [
      ['Decisiones con evidencia', 'Se ve dónde intervenir antes de que un problema crezca.'],
      ['Datos aislados por colegio', 'Cada institución solo ve su propia información.'],
      ['Trabajo del psicólogo más ágil', 'De la encuesta al reporte sin hojas de cálculo.'],
      ['Acceso por roles', 'Administrador, psicólogo o solo lectura.'],
    ],
    capturas: [
      ['rednexo-panel', 'rednexo · red del grupo', 'Sociograma interactivo de RedNexo: la red de relaciones de un grupo escolar', 1889, 911, 'rednexo-panel'],
      ['rednexo-sociograma', 'rednexo · sociograma', 'Sociograma de un grupo escolar'],
      ['rednexo-matriz', 'rednexo · matriz', 'Matriz sociométrica del grupo'],
      ['rednexo-reportes', 'rednexo · reportes', 'Reportes para el psicólogo escolar'],
    ],
    faq: [
      ['¿Qué es un sociograma?', 'Es un mapa de las relaciones dentro de un grupo, construido con un test sociométrico: preguntas como con quién preferirías trabajar. Muestra quién es elegido, quién elige y quién queda al margen.'],
      ['¿RedNexo reemplaza la valoración de un psicólogo?', 'No. Es una herramienta de apoyo: muestra cómo se relacionan los estudiantes para que el equipo psicosocial decida cómo intervenir.'],
      ['¿Los estudiantes necesitan cuenta?', 'No. Responden la encuesta desde un enlace público de su colegio.'],
      ['¿Quién ve los resultados?', 'Solo el personal que el colegio autoriza, según su rol.'],
      ['¿Se mezclan los datos de varios colegios?', 'No. Los datos de cada colegio se guardan aislados de los demás.'],
      ['¿Puedo llevarme los datos de mi colegio?', 'Sí. El administrador puede exportar la información del colegio.'],
    ],
  },
];

export const MENU = [
  { texto: 'Inicio', url: '/', id: 'inicio' },
  { texto: 'Soluciones', url: '/soluciones/', id: 'soluciones' },
  { texto: 'Nuestros productos', url: '/productos/', id: 'productos' },
  { texto: 'Nuestra empresa', url: '/empresa/', id: 'empresa' },
  { texto: 'Soporte', url: '/soporte/', id: 'soporte' },
  { texto: 'Contacto', url: '/contacto/', id: 'contacto' },
];

export const PILARES = [
  ['Innovación', 'Desarrollamos soluciones enfocadas en necesidades reales.', 'bombilla'],
  ['Simplicidad', 'Tecnología intuitiva que facilita el trabajo.', 'cursor'],
  ['Confianza', 'Seguridad, transparencia y compromiso.', 'escudo'],
  ['Evolución', 'Mejora continua de nuestros productos y servicios.', 'espiral'],
];

/** Beneficios comunes a todos los productos (los mismos que ya publicaba el portal). */
export const BENEFICIOS = [
  ['Entras con tu cuenta de Google', 'Sin contraseñas nuevas que recordar. Cada persona ve solo lo que su rol le permite.', 'llave'],
  ['Tus datos, aislados', 'La información de cada empresa o negocio está separada por reglas de seguridad.', 'escudo'],
  ['En el computador y el celular', 'Se usan desde el navegador, se adaptan a cualquier pantalla y se pueden instalar como aplicación.', 'pantalla'],
  ['Servicio en la nube', 'Tú lo usas, nosotros lo mantenemos: actualizaciones y correcciones incluidas.', 'nube'],
];

export const COMPROMISOS = [
  ['Entender antes de construir', 'tuerca', 'Partimos de lo que cada organización necesita de verdad y lo validamos con quienes van a usar el producto antes de decidir qué construir primero.'],
  ['Probar antes de publicar', 'check', 'Verificamos cada cambio con pruebas automáticas antes de que llegue a los clientes y, cuando el producto lo requiere, con un entorno de pruebas separado.'],
  ['Proteger los datos', 'escudo', 'La información de cada organización queda aislada de las demás y cada persona ve solo lo que su rol permite. Tratamos los datos personales conforme a la Ley 1581 de 2012.'],
  ['Ser honestos', 'balanza', 'Decimos con claridad lo que cada producto hace y lo que todavía no hace. No prometemos funciones que no existen.'],
  ['Acompañar de cerca', 'manos', 'Atendemos a cada cliente por nuestros canales de contacto y damos seguimiento a cada solicitud de ayuda hasta resolverla.'],
  ['Mejorar siempre', 'espiral', 'Trabajamos en ciclos cortos, revisamos lo que no funcionó y corregimos la causa, no solo el síntoma.'],
];

/**
 * Secciones sin contenido definitivo. Están ocultas en el sitio público (ni en las páginas ni en el pie).
 * Para recuperarlas cuando haya contenido: cambiar la clave a true, completar el texto en scripts/generar.mjs y regenerar.
 */
export const PENDIENTES = { centroAyuda: false, documentacion: false, equipo: false, redes: false };

export const EMPRESA = {
  quienes: [
    'ISKONEX es una empresa tecnológica dedicada al desarrollo, comercialización y evolución de soluciones de software especializadas para empresas, organizaciones y procesos educativos.',
    'No somos simplemente una empresa que ofrece servicios de desarrollo: construimos y comercializamos productos tecnológicos propios, cada uno enfocado en resolver necesidades específicas de un mercado distinto.',
  ],
  vision: 'Ser una empresa tecnológica referente en Latinoamérica, reconocida por desarrollar soluciones de software innovadoras, accesibles y confiables que transforman la manera en que las empresas trabajan, se organizan y crecen.',
  mision: 'Desarrollar soluciones de software intuitivas, seguras y accesibles que faciliten la gestión de empresas y organizaciones, optimicen sus procesos y les permitan trabajar con mayor eficiencia. Acompañamos a nuestros clientes en cada etapa, brindando tecnología confiable y soporte cercano.',
  calidad: [
    'En ISKONEX estamos comprometidos con el desarrollo y la mejora continua de soluciones de software que respondan a las necesidades reales de nuestros clientes. Trabajamos bajo principios de calidad, seguridad, transparencia e innovación, procurando ofrecer productos confiables, fáciles de utilizar y eficientes.',
    'Nos comprometemos a comprender las necesidades de nuestros clientes, cumplir los requisitos aplicables, proteger la información, evaluar continuamente nuestros productos y fortalecer nuestros procesos para garantizar experiencias satisfactorias y relaciones de confianza a largo plazo.',
  ],
};

export const FAQ_GENERAL = [
  ['¿Necesito instalar algo?', 'No. Los productos funcionan desde el navegador y, si quieres, se pueden instalar como aplicación desde él.'],
  ['¿Cómo entro?', 'Con tu cuenta de Google, o con el usuario que te dé tu docente o administrador, según el producto.'],
  ['¿Mis datos se mezclan con los de otras organizaciones?', 'No. Los datos de cada empresa, negocio, hotel o colegio se guardan separados por reglas de seguridad.'],
  ['¿Cómo pido una demostración?', 'Con el botón «Solicitar demo» o por el formulario de contacto. Te respondemos con una propuesta inicial.'],
  ['¿Qué pasa con mi información si dejo de usar el servicio?', 'Escríbenos a admin@iskonex.com y lo resolvemos contigo.'],
];

/* Soluciones por sector: agrupan productos existentes. Solo se usan datos reales de cada producto. */
export const SECTORES = [
  { slug: 'comercio', nombre: 'Comercio y tiendas', icono: 'tienda', productos: ['vertice'],
    titular: 'Tu tienda o almacén, bajo control.',
    intro: 'Para almacenes y tiendas de toda índole, con una o varias sucursales: inventario por sucursal, ventas en caja y cuadre del efectivo al cierre, en un solo sistema.' },
  { slug: 'hoteleria', nombre: 'Hotelería y alojamiento', icono: 'cama', productos: ['hotelex'],
    titular: 'Reservas directas y un hotel coordinado.',
    intro: 'Para hoteles y alojamientos: una web pública donde el huésped consulta disponibilidad y solicita su reserva, y un panel interno para operar recepción, limpieza y mantenimiento.' },
  { slug: 'educacion', nombre: 'Educación', icono: 'birrete', productos: ['teclex', 'codekid', 'rednexo'],
    titular: 'Herramientas para el aula y el bienestar del grupo.',
    intro: 'Para colegios, docentes y equipos psicosociales: mecanografía y programación que se aprenden jugando, y un mapa de las relaciones dentro de cada grupo.' },
  { slug: 'empresas', nombre: 'Empresas y equipos', icono: 'equipo', productos: ['projex'],
    titular: 'Proyectos con el equipo alineado.',
    intro: 'Para empresas y equipos que gestionan proyectos con Scrum: del backlog al sprint, con las actividades a la vista y el progreso medible.' },
];

/* Franja de confianza: solo afirmaciones verdaderas para todos los productos. */
export const CONFIANZA = [
  ['Datos aislados', 'Cada organización ve solo su información, separada por reglas de seguridad.', 'escudo'],
  ['Acceso con Google', 'Sin contraseñas nuevas que recordar.', 'llave'],
  ['Permisos por rol', 'Cada persona ve lo que su rol le permite.', 'manos'],
  ['Conexión cifrada', 'Todo viaja por HTTPS entre tu navegador y el servicio.', 'candado'],
  ['Actualizaciones incluidas', 'Nosotros mantenemos y mejoramos el servicio.', 'espiral'],
];

/* SEO: título y descripción de cada página de producto, pensados para lo que la gente busca en Google. */
export const SEO_PRODUCTO = {
  vertice: ['Software de inventario y caja para tiendas | Vértice', 'Controla el inventario por sucursal, vende en caja y cuadra el efectivo al cierre. Software para tiendas, almacenes, ferreterías y droguerías.'],
  hotelex: ['Software para hoteles con reservas directas | Hotelex', 'Web de reservas con disponibilidad en tiempo real y panel para recepción, limpieza, mantenimiento e inventario del hotel.'],
  teclex: ['Mecanografía para niños en español | Teclex', 'Plataforma para aprender a teclear en primaria: lecciones por mundos, juegos, medallas y seguimiento para el docente.'],
  codekid: ['Programación para niños de 7 a 16 años | CodeKid', 'Del bloque visual al código real en JavaScript y Python, con un mapa de aventura de 10 niveles y seguimiento para el docente.'],
  projex: ['Software Scrum para gestionar proyectos | Projex', 'Backlog, sprints y progreso medible para equipos que gestionan proyectos con Scrum.'],
  rednexo: ['Sociograma y test sociométrico para colegios | RedNexo', 'Test sociométrico y sociograma en línea para colegios: los estudiantes responden desde un enlace y ves el mapa del grupo, quién lidera y quién queda aislado.'],
};

/* Páginas de Vértice por tipo de negocio. «tipo» debe coincidir con un título de PRODUCTOS[vertice].negocios.items. */
export const VERTICE_TIPOS = [
  { slug: 'ropa-y-calzado', tipo: 'Ropa y calzado', para: 'tiendas de ropa y calzado', titulo: 'Software para tiendas de ropa y calzado | Vértice' },
  { slug: 'ferreteria', tipo: 'Ferretería y materiales', para: 'ferreterías y depósitos de materiales', titulo: 'Software para ferreterías | Vértice' },
  { slug: 'tienda-y-supermercado', tipo: 'Tienda de barrio y supermercado', para: 'tiendas de barrio y supermercados', titulo: 'Software para tienda de barrio y supermercado | Vértice' },
  { slug: 'drogueria', tipo: 'Droguería', para: 'droguerías', titulo: 'Software para droguerías | Vértice' },
  { slug: 'tecnologia-y-repuestos', tipo: 'Tecnología y repuestos', para: 'tiendas de tecnología y repuestos', titulo: 'Software para tiendas de tecnología y repuestos | Vértice' },
];

/* Servicio: diseño y construcción de páginas web con módulo de administración.
   Sin precios, plazos ni clientes inventados: el precio se da en una propuesta según el alcance. */
export const PAGINAS_WEB = {
  titular: 'Páginas web novedosas que tú mismo actualizas.',
  lead: 'Diseñamos y construimos el sitio web de tu empresa con un estilo propio y efectos modernos, e incluimos un módulo de administración para que cambies imágenes y textos sin depender de un programador.',
  breve: 'Diseño y construcción de sitios web modernos, con módulo de administración de imágenes y textos.',
  galeria: {
    titulo: 'Imágenes que impactan',
    texto: 'Una buena fotografía hace que quien llega a tu sitio se quede. Tus imágenes se ven grandes y nítidas, y las optimizamos para que el sitio cargue rápido.',
    fotos: [
      ['paisaje-lago', 'Lago de montaña al atardecer con botes rojos y un cielo de colores', 1920, 1080],
      ['paisaje-niebla', 'Colinas verdes con niebla al amanecer', 1920, 1080],
      ['paisaje-noche', 'Montañas nevadas de noche bajo un cielo estrellado', 1920, 1214],
    ],
  },
  incluye: [
    ['Diseño propio para tu marca', 'Nada de plantillas repetidas: tu sitio sigue tus colores, tu logo y la forma de hablar de tu empresa.', 'bombilla'],
    ['Se ve bien en todas partes', 'Pensado para celular, tableta y computador, que es donde te buscan tus clientes.', 'pantalla'],
    ['Módulo de administración', 'Un panel privado para cambiar textos e imágenes de tu sitio cuando lo necesites, sin programar.', 'lapiz'],
    ['Efectos que atrapan', 'Animaciones suaves y transiciones modernas que respetan a quien prefiere menos movimiento.', 'cursor'],
    ['Listo para Google', 'Títulos, descripciones, mapa del sitio y datos estructurados según las buenas prácticas de Google.', 'buscar'],
    ['Seguro y rápido', 'Conexión cifrada, cabeceras de seguridad e imágenes livianas para que cargue rápido.', 'escudo'],
  ],
  admin: [
    'Cambia los textos de cada sección de tu sitio.',
    'Sube o reemplaza imágenes de tus productos, servicios y equipo.',
    'Entra con tu propio usuario a un panel privado.',
    'Los cambios se ven en tu sitio sin depender de un programador.',
  ],
  pasos: [
    ['Conversamos', 'Nos cuentas qué hace tu empresa, a quién le hablas y qué quieres lograr con tu sitio.'],
    ['Diseñamos', 'Te presentamos la propuesta visual y la ajustamos contigo.'],
    ['Construimos', 'Hacemos el sitio y su módulo de administración, y lo probamos en celular y computador.'],
    ['Publicamos', 'Lo ponemos en línea con tu dominio y te enseñamos a usar el administrador.'],
    ['Te acompañamos', 'Resolvemos tus dudas mientras empiezas a actualizar tu sitio.'],
  ],
  faq: [
    ['¿Puedo cambiar los textos y las imágenes yo mismo?', 'Sí. Tu sitio incluye un módulo de administración privado desde el que cambias textos e imágenes sin programar.'],
    ['¿Cuánto cuesta una página web?', 'Depende de las secciones y funciones que necesites. Cuéntanos tu caso y te enviamos una propuesta.'],
    ['¿Se ve bien en el celular?', 'Sí. Diseñamos cada sitio para celular, tableta y computador.'],
    ['Ya tengo una página web. ¿Pueden renovarla?', 'Sí. Podemos rediseñarla, agregarle el módulo de administración y mejorar su velocidad y seguridad.'],
    ['¿Necesito tener un dominio?', 'Si ya tienes uno, lo conectamos. Si no, te orientamos para registrarlo a nombre de tu empresa.'],
    ['¿Me garantizan el primer lugar en Google?', 'Nadie puede garantizarlo. Construimos tu sitio con las buenas prácticas que Google recomienda para que tenga bases sólidas.'],
  ],
};
