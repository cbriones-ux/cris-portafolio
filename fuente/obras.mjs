// Las filas agrupan las obras que deben compartir una misma altura en escritorio.
// Cada archivo se presenta en su proporción original.
const img = (file, title, note = '', alt = '') => ({file: file+'.webp', title, note, alt});
const video = (file, poster, title, note = '') => ({file, poster, title, note});

export const destacados = [
  {
    slug: 'fartman', title: 'FARTMAN', cat: 'Ilustraciones', sub: 'Ilustración',
    cover: 'fartman.webp', alt: 'Fartman, portada de cómic ilustrada en una escena nocturna de Santiago',
    desc: 'Portada de cómic ilustrada · Obra completa y cuatro planos detalle.',
    rows: [
      [img('fartman','Portada completa')],
      [img('protagonista','Detalle: protagonista y entintado'), img('accion','Detalle: personaje secundario y acción')],
      [img('ciudad','Detalle: escena urbana y trama'), img('letras','Detalle: lettering y composición')]
    ]
  },
  {
    slug: 'yipao', title: 'YIPAO', cat: 'Ilustraciones', sub: 'Ilustración', client: 'Peregrino Coffee Roasters',
    cover: 'yipao.webp', alt: 'Frasco de café y polera de Yipao en una cafetería botánica',
    desc: 'Ilustración aplicada a packaging y vestuario.',
    rows: [
      [img('yipao','Yipao · Peregrino','Packaging y vestuario.')],
      [video('ilustracion.mp4','proceso.jpeg','Proceso','Video de ilustración'), img('etiqueta','Arte final','Ilustración de la etiqueta','Etiqueta completa Yipao Colombia de Peregrino Coffee Roasters, con jeep amarillo cargado de sacos de café y fondo turquesa y naranja')],
      { title:'La ilustración cobra vida.', note:'Packaging y piezas de cafetería. Haz clic en una imagen para verla completa.' },
      [img('portavasos','Packaging','Portavasos Yipao','Portavasos turquesa y naranja de café Yipao con dos vasos blancos de Peregrino'),img('vaso','Vaso','Vaso para llevar','Vaso blanco de Yipao Peregrino en la cafetería')],
      [img('exhibidor','Exhibición','Exhibidor de mesa'),img('cartel','Promoción','Gráfica promocional')]
    ]
  },
  {
    slug: 'comoycomo', title: 'ComoyComo', cat: 'Ilustraciones', sub: 'Identidad de marca',
    cover:'comoycomo.webp', alt: 'ComoyComo, zoom del logo con personaje ilustrado',
    area:'Branding · Ilustración · Aplicaciones',
    desc: 'Una identidad ilustrada, directa y reconocible, construida desde un personaje central y llevada a distintos puntos de contacto: packaging, café, merchandising y experiencia de marca.',
    rows: [
      [img('identidad','Logo completo','Identidad principal de ComoyComo.'),img('boceto','Boceto','Exploración inicial del personaje y lenguaje visual.')],
      [img('construccion','Construcción','Construcción geométrica del símbolo.'),img('detalle','Detalle de marca','Zoom al personaje y lettering.')],
      [img('cafe','Aplicación en café','Aplicación de marca en vasos y experiencia de cafetería.')],
      [img('bolsa','Packaging','Aplicación de marca en bolsa de despacho.'),img('tote','Merchandising','Aplicación gráfica en tote bag.')],
      [img('experiencia','Experiencia de marca','Marca aplicada en uniforme, packaging y punto de venta.')]
    ]
  },
  {
    slug:'alaguapato', title:'Alaguapato 2025', cat:'Stands BTL', sub:'Activación', client:'Head & Shoulders + Old Spice',
    cover:'alaguapato/portada.webp', motion:'alaguapato/vitrina.mp4', alt:'Old Spice Dance en Alaguapato 2025',
    desc:'Un espacio de juegos y entretención para Head & Shoulders y Old Spice en Alaguapato de Red Bull. La propuesta reunió baile, un toro mecánico y un túnel refrescante, con entrega de merchandising, premios instantáneos y muestras de producto.',
    rows: [
      [video('alaguapato/video-completo.mp4','alaguapato/video-poster.jpg','La experiencia en vivo · Alaguapato 2025')],
      [img('alaguapato/portada','Vista principal · Old Spice Dance'),img('alaguapato/plano-general','Distribución general de la activación')],
      [img('alaguapato/acceso','Pórtico · Zona de frescura'),img('alaguapato/old-spice-dance','Old Spice Dance · Juego de baile')],
      [img('alaguapato/toro','Head & Shoulders · Toro mecánico'),img('alaguapato/toro-experiencia','Head & Shoulders · Experiencia de juego')],
      [img('alaguapato/tunel','Túnel refrescante · Vista exterior'),img('alaguapato/tunel-interior','Túnel refrescante · Vista interior')]
    ]
  }
];
