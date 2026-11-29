// Contenido único del portal de ISKONEX. Para agregar un producto: añadir una entrada a PRODUCTOS (y su logo en public/brand/productos/).
// Todo lo que aquí se afirma debe estar respaldado por el repositorio del producto; si falta información, déjese vacío o «en preparación».

export const SITIO = {
  url: 'https://iskonex.com',
  correo: 'admin@iskonex.com',
  eslogan: 'AGILE WORK PLATFORM',
  lema: 'Conecta equipos. Impulsa resultados.',
};

/** Direcciones de los productos. Cambiar aquí cuando cambie un dominio. */
export const PRODUCTOS = [
  {
    slug: 'vertice', nombre: 'Vértice', categoria: 'Gestión comercial',
    logo: { color: '/brand/productos/vertice-logo-color.svg', blanco: '/brand/productos/vertice-logo-blanco.svg' },
    breve: 'Ventas, inventario, cajas y operación de almacenes y tiendas de toda índole, con sucursales y roles.',
    titular: 'Todo tu negocio comercial, en un solo lugar.',
    propuesta: 'Vértice by ISKONEX es el software para administrar almacenes y tiendas: controla qué tienes en cada sucursal, vende en caja, cuadra el efectivo y consulta cómo va el negocio. Un solo producto atiende a muchos negocios, y cada uno queda aislado de los demás.',
    entrar: { texto: 'Entrar a Vértice', url: 'https://vertice.iskonex.com' },
    demo: { texto: 'Probar el demo', url: 'https://demovertice.iskonex.com' },
    problemas: [
      ['No saber cuánto hay en cada sucursal', 'Existencias por sucursal, con entradas, traslados y ajustes que dejan registro de cada movimiento.'],
      ['Cajas que no cuadran al cierre', 'Apertura con efectivo inicial, arqueo y cierre con el total por medio de pago; las diferencias se explican.'],
      ['Costos y datos a la vista de quien no debe verlos', 'Cada rol ve solo lo que necesita: por ejemplo, el cajero no ve los costos.'],
    ],
    funciones: [
      'Productos con variantes (talla, color) y campos según el tipo de negocio',
      'Lotes con vencimiento y seriales con garantía',
      'Código de barras, escáner y etiquetas',
      'Caja con venta, descuentos, pago repartido en varios medios, fiado y abonos',
      'Arqueo y cierre de caja, con cierre imprimible',
      'Anulación de ventas y comprobante de venta',
      'Entradas de mercancía, traslados entre sucursales y ajustes',
      'Proveedores, clientes, retiros y gastos de caja',
      'Alertas de inventario bajo y reportes',
      'Roles de propietario, gerente, bodeguero y cajero',
    ],
    beneficios: [
      ['Control real del inventario', 'Sabes qué hay, dónde y qué se movió.'],
      ['Cajas más claras', 'El cierre muestra cuánto debía haber y qué diferencia hay.'],
      ['Varios negocios, un solo producto', 'Cada negocio tiene sus sucursales, su equipo y su catálogo, aislados de los demás.'],
      ['En computador y celular', 'Se usa desde el navegador y se puede instalar como aplicación.'],
    ],
    capturas: [
      ['store-variantes', 'vértice · variantes', 'Gestión de variantes de producto por talla y color'],
      ['store-entradas', 'vértice · entradas de mercancía', 'Entradas de mercancía por sucursal'],
      ['store-cierres', 'vértice · cierres de caja', 'Cierres de caja con arqueo y diferencias'],
    ],
    faq: [
      ['¿Emite factura electrónica?', 'Por ahora no. El comprobante indica que no es factura electrónica. La facturación electrónica requiere un proveedor tecnológico y se evaluará más adelante.'],
      ['¿Se conecta con el datáfono?', 'Por ahora no: el cajero registra el medio de pago y la referencia.'],
      ['¿Puedo vender sin conexión a internet?', 'Todavía no. Para registrar ventas se necesita conexión.'],
      ['¿Sirve para varias sucursales?', 'Sí. Cada sucursal tiene su inventario y sus cajas, y el propietario ve el conjunto.'],
      ['¿Cómo lo pruebo?', 'Hay un entorno de demostración para recorrerlo con tu equipo. Pídelo con el botón de demostración.'],
    ],
  },
  {
    slug: 'hotelex', nombre: 'Hotelex', categoria: 'Gestión hotelera',
    logo: { color: '/brand/productos/hotelex-logo-color.png', blanco: '/brand/productos/hotelex-logo-blanco.png' },
    breve: 'Reservas, habitaciones, huéspedes, recepción y operación de alojamiento, con web pública de reservas.',
    titular: 'Reserva directa y operación del hotel en un solo sistema.',
    propuesta: 'Hotelex by ISKONEX reúne dos caras de un mismo sistema: una web pública donde el huésped consulta la disponibilidad en tiempo real y solicita su reserva, y un panel interno con todo lo que el hotel necesita para operar cada día.',
    entrar: { texto: 'Entrar a Hotelex', url: 'https://booking.iskonex.com/admin/' },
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
    logo: { color: '/brand/productos/teclex-logo-color.png', blanco: '/brand/productos/teclex-logo-blanco.png' },
    breve: 'Plataforma educativa para desarrollar velocidad, precisión y habilidades de escritura con ejercicios interactivos de teclado.',
    titular: 'Aprender a teclear, jugando.',
    propuesta: 'Teclex by ISKONEX es una plataforma de mecanografía en español, pensada para primaria: lecciones por mundos, juegos y medallas para el estudiante, y clases y paneles de seguimiento para el docente.',
    entrar: { texto: 'Abrir Teclex', url: 'https://teclea.iscosanchez.com' },
    demo: null,
    problemas: [
      ['Aprender a teclear sin método', 'Un recorrido ordenado de lecciones que construye la memoria muscular paso a paso.'],
      ['Estudiantes que se aburren', 'Mundos, minijuegos, medallas, retos diarios y una tienda con monedas ganadas.'],
      ['Docentes sin visibilidad del progreso', 'Clases con código, tareas con entrega automática y reportes por estudiante.'],
    ],
    funciones: [
      '144 lecciones en 10 mundos',
      'Teclado virtual y guía de manos mientras se escribe',
      'Refuerzo adaptativo y práctica libre',
      '5 minijuegos',
      'Puntos de experiencia, monedas, racha, medallas, retos diarios y avatar',
      'Clases con código y QR, y alumnos con usuario y PIN (tarjetas imprimibles)',
      'Tareas con entrega automática y mapa de calor del grupo',
      'Resumen del progreso, exportación a CSV, boletín y certificados',
      'Español e inglés',
    ],
    beneficios: [
      ['Aprendizaje progresivo', 'Cada mundo prepara el siguiente.'],
      ['Motivación sostenida', 'Juegos, medallas y retos mantienen el interés.'],
      ['Seguimiento para docentes', 'Se ve quién avanza y quién necesita refuerzo.'],
      ['Sin anuncios ni rastreadores', 'La plataforma no usa analítica ni publicidad.'],
    ],
    capturas: [
      ['teclex-cursos', 'teclex · cursos', 'Curso de mecanografía con mundos y lecciones'],
      ['teclex-leccion', 'teclex · lección', 'Lección con teclado virtual y guía de dedos'],
      ['teclex-juegos', 'teclex · juegos', 'Juegos de práctica'],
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
    logo: { color: '/brand/productos/codekid-logo-color.png', blanco: '/brand/productos/codekid-logo-blanco.png' },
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
      'Mapa de aventura de 10 niveles y 51 retos',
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
    logo: { color: '/brand/productos/projex-logo-color.png', blanco: '/brand/productos/projex-logo-blanco.png' },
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
    logo: { color: '/brand/productos/rednexo-logo-color.png', blanco: '/brand/productos/rednexo-logo-blanco.png' },
    breve: 'Inteligencia sociométrica para psicólogos escolares: entiende las relaciones y las redes dentro de cada grupo.',
    titular: 'Entiende las conexiones dentro de cada grupo.',
    propuesta: 'RedNexo by ISKONEX convierte encuestas de relaciones entre estudiantes en un mapa visual de cada grupo. Ayuda al equipo psicosocial del colegio a ver quién lidera, quién queda aislado y dónde conviene intervenir.',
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
      ['rednexo-sociograma', 'rednexo · sociograma', 'Sociograma de un grupo escolar'],
      ['rednexo-matriz', 'rednexo · matriz', 'Matriz sociométrica del grupo'],
      ['rednexo-reportes', 'rednexo · reportes', 'Reportes para el psicólogo escolar'],
    ],
    faq: [
      ['¿Los estudiantes necesitan cuenta?', 'No. Responden la encuesta desde un enlace público de su colegio.'],
      ['¿Quién ve los resultados?', 'Solo el personal que el colegio autoriza, según su rol.'],
      ['¿Se mezclan los datos de varios colegios?', 'No. Los datos de cada colegio se guardan aislados de los demás.'],
      ['¿Puedo llevarme los datos de mi colegio?', 'Sí. El administrador puede exportar la información del colegio.'],
    ],
  },
];

export const MENU = [
  { texto: 'Inicio', url: '/', id: 'inicio' },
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
  ['Entender antes de construir', 'tuerca'],
  ['Probar antes de publicar', 'check'],
  ['Proteger los datos', 'escudo'],
  ['Ser honestos', 'balanza'],
  ['Acompañar de cerca', 'manos'],
  ['Mejorar siempre', 'espiral'],
];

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
