/* =========================================================
   ZARROZ · DATOS EDITABLES DE LA WEB
   Este es el único archivo que necesitas tocar para cambiar
   precios, platos o datos de contacto.
   - Los textos van siempre entre comillas "así".
   - Los precios van sin comillas y con punto decimal: 16.5
   - Si un dato está vacío "", ese botón o enlace no aparece.
   ========================================================= */

window.ZARROZ = {
  // Aviso amarillo de "web en pruebas". Ponlo en false al lanzar.
  enPruebas: false,

  // ---- Antes de abrir ----
  // "pedidosAbiertos": false = se ve la carta, pero no se puede pedir (sin botones + y −
  //   ni formulario), y arriba sale el aviso. El día que abráis, ponlo en true.
  // "aviso": el texto de la franja de arriba y del recuadro del pedido.
  // "fecha": el día de apertura (AAAA-MM-DD). Hasta entonces, los eventos solo se piden desde ese día.
  // "mostrarPrecios": false oculta los precios de la carta (mientras no estén los definitivos).
  apertura: {
    pedidosAbiertos: false,
    aviso: "Abrimos el 15 de enero",
    fecha: "2027-01-15",
    mostrarPrecios: false
  },

  // ---- Contacto ----
  email: "pedidos@zarroz.com",
  telefono: "",   // Vacío = no se muestra en la web. Pon aquí el número nuevo cuando lo tengáis. Ejemplo: "600 000 000"
  whatsapp: "34649119997",    // Solo números con prefijo, sin + ni espacios. Ejemplo: "34600000000"
  instagram: "https://www.instagram.com/_zarroz_/",       // Ejemplo: "https://www.instagram.com/zarroz"
  direccion: "Calle Tumaco, 16, 28027 Madrid",   // Sale en el pie, con enlace a Google Maps. Vacío "" = no sale.

  // ---- Botón de WhatsApp siempre visible (abajo a la derecha) ----
  // "mostrar": true para que salga, false para quitarlo.
  // "color": "teja" (rojo de la marca) o "verde" (el verde de WhatsApp de la web).
  // "mensaje": el texto que el cliente encuentra ya escrito al abrir WhatsApp.
  whatsappFlotante: {
    mostrar: true,
    color: "teja",
    mensaje: "Hola, os escribo desde la web de Zarroz. "
  },

  // ---- Reglas de pedido ----
  racionesMin: 3,      // mínimo de raciones por arroz (una paella)
  racionesMax: 8,      // máximo por paella
  recogidaPaellera: "entre hora y media y dos horas después de entregarla",

  // ---- Días y horas de entrega ----
  // "dias": 0 = domingo, 1 = lunes … 6 = sábado. Solo se pueden pedir esos días.
  // "horas": las horas de entrega que aparecen para elegir.
  // "festivos": además de esos días, se reparte en los festivos de la Comunidad de Madrid.
  // ACTUALIZAR CADA AÑO: la Comunidad publica el calendario del año siguiente en el BOCM
  // hacia septiembre-octubre. Añade la lista nueva con el formato "AAAA-MM-DD".
  // PROVISIONAL: confirmar las horas de entrega.
  servicio: {
    dias: [5, 6, 0],   // viernes, sábados y domingos
    textoDias: "viernes, sábados, domingos y festivos",
    horas: ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30"],
    // Días especiales en que también repartimos: al elegirlos, la web ofrece pedir por email o teléfono.
    especiales: [
      { fecha: "2026-12-24", nombre: "Nochebuena" },
      { fecha: "2026-12-31", nombre: "Nochevieja" }
    ],
    festivos: {
      // 2026 (BOCM 25-09-2025 y 12-12-2025)
      2026: ["2026-01-01", "2026-01-06", "2026-04-02", "2026-04-03", "2026-05-01", "2026-05-02", "2026-08-15",
             "2026-10-12", "2026-11-02", "2026-12-07", "2026-12-08", "2026-12-25"],
      // 2027 (Decreto 82/2026, BOCM 01-10-2026)
      2027: ["2027-01-01", "2027-01-06", "2027-03-19", "2027-03-25", "2027-03-26", "2027-05-01", "2027-08-16",
             "2027-10-12", "2027-11-01", "2027-12-06", "2027-12-08", "2027-12-25"]
    }
  },
  // ---- Envío del pedido por email desde la web (EmailJS) ----
  // Las claves salen de la cuenta de EmailJS. Mientras estén vacías "", el botón
  // «Enviar por email» abre el correo del cliente, como antes.
  // "publicKey": Account → Public Key · "servicio": Email Services → Service ID
  // "plantillaZarroz": el aviso que nos llega · "plantillaCliente": el email «pedido recibido» al cliente
  emailjs: {
    publicKey: "kyQnVmyktLtOUDlv4",
    servicio: "service_k5oaucs",
    plantillaZarroz: "template_wgzxvg8",
    plantillaCliente: "template_qydij5l"
  },

  // Cuánto tardamos en confirmar un pedido (sale al enviarlo).
  confirmacion: "lo antes posible",

  // ---- Redes sociales (cinta y fotos antes de las preguntas) ----
  // "usuario" es el nombre que sale en la cinta. "fotos" son imágenes de assets/img/redes/.
  // Mientras no haya fotos, salen ilustraciones en su lugar.
  redes: {
    usuario: "@_zarroz_",
    fotos: []   // Vacío = salen ilustraciones. Fotos que había: "bogavante-sol.jpg", "paella-valenciana.jpg", "bogavante-alcachofa.jpg", "senyoret.jpg", "carabineros.jpg", "cocido.jpg", "bogavante-cigalas.jpg"
  },

  // ---- Opiniones de clientes ----
  // "ejemplo: true" marca opiniones de muestra: solo se ven mientras la web está en pruebas.
  // Al tener opiniones reales, bórralas y pon las de verdad sin "ejemplo".
  opiniones: [
    { texto: "Pedimos para el cumpleaños de mi padre y fue lo más comentado de la comida. Llegó en su punto y nosotros, sentados con todos.", nombre: "Marta", detalle: "Chamartín · Arroz de bogavante", ejemplo: true },
    { texto: "El socarrat, como en Valencia. Mi suegro es de Sueca, tierra de arroz, y repitió dos veces.", nombre: "Javier", detalle: "Hortaleza · A banda de rape", ejemplo: true },
    { texto: "Cero cocina: lo trajeron, comimos y recogieron la paella como si nada. Para los domingos en casa, perfecto.", nombre: "Lucía", detalle: "Las Tablas · Secreto ibérico", ejemplo: true }
  ],

  // ---- Envío por código postal ----
  // Precio de envío y códigos postales de cada zona.
  // Si un código postal no aparece en ninguna zona, la web avisa de que no repartimos allí.
  envio: [
    { precio: 6, cps: ["28001", "28002", "28003", "28006", "28007", "28009", "28010", "28016", "28017", "28020",
                       "28022", "28027", "28028", "28029", "28030", "28033", "28036", "28037", "28039", "28042",
                       "28043", "28046", "28050", "28055", "28109"] },
    { precio: 9, cps: ["28004", "28005", "28008", "28011", "28012", "28013", "28014", "28015", "28018", "28019",
                       "28021", "28023", "28024", "28025", "28026", "28031", "28032", "28034", "28035", "28038",
                       "28040", "28041", "28044", "28045", "28047", "28048", "28049", "28051", "28052", "28053", "28054"] }
  ],

  // ---- Precio del envío por distancia ----
  // Fuera de la zona gratis, el envío se cobra según la distancia en línea recta desde el local
  // ("origen", calle Tumaco 16). "hastaKm": hasta cuántos km vale cada precio; el último vale para el resto.
  // Solo se reparte en los códigos postales de la lista "envio" (si un CP no está, la web dice que no llegamos).
  // Si la web no consigue situar la dirección, el envío sale "a confirmar" y se lo decís al confirmar el pedido.
  envioPorDistancia: {
    origen: [40.44511, -3.63508],
    tramos: [
      { hastaKm: 8, precio: 6 },
      { hastaKm: 999, precio: 9 }
    ]
  },

  // ---- Zona de envío gratis (dibujada en el mapa) ----
  // Si la dirección del cliente cae dentro de este contorno, el envío es gratis; si no, se cobra
  // según el código postal (lista de arriba). La web localiza la dirección con CartoCiudad
  // (servicio público del Instituto Geográfico Nacional). En los códigos postales de "cps", que son
  // los que tocan la zona, si no la encuentra el envío sale "a confirmar".
  // "barrios" es el texto que se enseña al cliente. "poligono": puntos [latitud, longitud] del contorno (la zona roja del mapa, con 60 m de margen).
  zonaGratis: {
    barrios: "Quinta de los Molinos, Conde Orgaz, Piovera y Palomas",
    cps: ["28017", "28022", "28027", "28033", "28037", "28042", "28043"],
    poligono: [
      [40.45015, -3.65401],
      [40.45171, -3.65223],
      [40.45329, -3.64807],
      [40.45607, -3.64565],
      [40.46127, -3.63991],
      [40.4619, -3.63788],
      [40.46214, -3.63509],
      [40.46315, -3.63483],
      [40.46369, -3.63345],
      [40.46395, -3.62374],
      [40.4634, -3.62136],
      [40.46046, -3.61756],
      [40.45494, -3.60719],
      [40.45262, -3.6046],
      [40.45124, -3.60374],
      [40.45013, -3.60387],
      [40.4483, -3.60548],
      [40.44584, -3.60859],
      [40.44492, -3.61194],
      [40.44323, -3.6138],
      [40.44045, -3.61892],
      [40.43928, -3.62577],
      [40.43913, -3.62888],
      [40.4369, -3.63918],
      [40.43562, -3.64052],
      [40.4367, -3.64068],
      [40.43671, -3.64211],
      [40.43945, -3.64283],
      [40.44301, -3.64832],
      [40.44679, -3.6519],
      [40.44776, -3.65375]
    ]
  },

  // ---- Carta: arroces (precio por ración) ----
  // "grupo" decide en qué apartado sale: "carne", "marisco" o "temporada".
  // "descripcion" (opcional) sale debajo del nombre, en pequeño.
  // "etiqueta" (opcional) sale como distintivo: "El clásico", "Recomendado", "El más pedido", "Nuevo"…
  // "anfitrion" (opcional) es el tipo de anfitrión que va con ese arroz (territorio creativo de la marca).
  // "icono" (opcional) es la ilustración que sale a la izquierda del plato (archivo en assets/img/ilustraciones, sin .svg).
  arroces: [
    { nombre: "Secreto ibérico", icono: "plato-cerdo", anfitrion: "El anfitrión elegante", descripcion: "Secreto Joselito, panceta ibérica salada y calabaza de la huerta", precio: 16, grupo: "carne" },
    { nombre: "Rabo de toro", icono: "plato-toro", anfitrion: "El anfitrión clásico", descripcion: "Rabo de toro guisado a fuego lento durante horas, con setas de temporada", precio: 16, grupo: "carne" },
    { nombre: "Costillas", icono: "plato-costillas", anfitrion: "El anfitrión perfeccionista", descripcion: "Costilla ibérica a baja temperatura y en papillote, con setas de temporada", precio: 16, grupo: "carne" },
    { nombre: "Arroz al horno", icono: "plato-arroz-al-horno", anfitrion: "El anfitrión planificador", descripcion: "Receta valenciana de siempre: costilla, morcilla, garbanzo y tomate al horno", precio: 16, grupo: "carne" },
    { nombre: "Carabineros", icono: "plato-carabinero", anfitrion: "El anfitrión generoso", descripcion: "Carabinero y todo el jugo de sus cabezas, con sepia y alcachofa", precio: 16, grupo: "marisco" },
    { nombre: "A banda de rape", icono: "plato-rape", anfitrion: "El anfitrión consciente", descripcion: "Rape de lonja y gamba roja sobre un fumet de pescado de roca", precio: 16, grupo: "marisco" },
    { nombre: "Arroz de bogavante", icono: "plato-bogavante", anfitrion: "El anfitrión sibarita", descripcion: "Bogavante y todo su jugo sobre un fumet de marisco de horas", precio: 16, grupo: "marisco" },
    { nombre: "Arroz de cocido", icono: "plato-cocido", anfitrion: "El anfitrión castizo", descripcion: "El cocido madrileño hecho arroz: garbanzo, chorizo, morcilla y tocino", precio: 16, grupo: "temporada" }
  ],

  // ---- Carta: fideuà (precio por ración, mismas paellas que el arroz) ----
  fideuas: [
    { nombre: "Fideuà de carabineros", icono: "plato-fideua-carabineros", anfitrion: "El anfitrión original", descripcion: "Fideo fino tostado en el jugo del carabinero, con sepia", precio: 16 },
    { nombre: "Fideuà de cocido", icono: "plato-fideua-cocido", anfitrion: "El anfitrión atrevido", descripcion: "Fideo fino tostado con todo el sabor del cocido madrileño", precio: 16 }
  ],

  // ---- Carta: para empezar ----
  // "opciones" son los tamaños. Si solo hay uno, deja una opción.
  // "detalle" (opcional) sale junto al tamaño: gramos, unidades… Ejemplo: detalle: "6 uds"
  entrantes: [
    { nombre: "Croquetas de jamón ibérico", icono: "plato-croquetas", opciones: [{ nombre: "Media", detalle: "5 uds", precio: 6 }, { nombre: "Entera", detalle: "10 uds", precio: 10 }] },
    { nombre: "Ensaladilla rusa", icono: "plato-ensaladilla", opciones: [{ nombre: "Media", detalle: "300 g", precio: 6 }, { nombre: "Entera", detalle: "600 g", precio: 10 }] },
    { nombre: "Gildas", icono: "plato-gilda", nota: "4 unidades", opciones: [{ nombre: "Ración", precio: 6 }] }
  ],

  // ---- Carta: para acompañar el arroz ----
  // Salen al final de los apartados que digas en "grupos": "carne", "marisco", "temporada" o "fideua".
  // Mismo formato que los entrantes.
  extras: [
    { nombre: "Alioli", icono: "plato-alioli", nota: "Tarrina de 160 ml", grupos: ["marisco", "fideua"], opciones: [{ nombre: "Tarrina", precio: 2 }] }
  ],

  // ---- Carta: vinos ----
  // Mismo formato que los entrantes. "nota" sale tras el precio (bodega, uva, D.O.…).
  vinos: [
    { nombre: "Vino tinto", icono: "botella-vino-tinto", nota: "Rioja crianza · 75 cl", opciones: [{ nombre: "Botella", precio: 18 }] },
    { nombre: "Vino blanco", icono: "botella-vino-blanco", nota: "Albariño · 75 cl", opciones: [{ nombre: "Botella", precio: 12 }] }
  ]
};
