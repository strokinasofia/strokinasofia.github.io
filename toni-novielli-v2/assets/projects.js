// Proyectos del portfolio. Para añadir una foto, copia una línea y cambia el nombre del archivo.
// La portada de cada proyecto es assets/fotos/tira-<id>.webp. "foto" vive en assets/fotos, "video" en assets/video, "pie" es el texto que sale encima (opcional).
const PROYECTOS = [
  {
    id: "la-velada", nombre: "La Velada", tipo: "Estadio",
    texto: "Ring, actuaciones y un estadio entero. En un formato así no existen las segundas tomas.",
    media: [
      {"foto": "velada-01", "w": 1320, "h": 2347, "alt": "Ring de La Velada entre pirotecnia y haces azules sobre el público"},
      {"foto": "velada-02", "w": 1320, "h": 2347, "alt": "Estructura en X iluminada en naranja sobre el público de La Velada"},
      {"foto": "velada-03", "w": 1320, "h": 2347, "alt": "Escenario de La Velada en azul con humo sobre la pista"},
    ]
  },
  {
    id: "the-room", nombre: "The Room", tipo: "Fiesta itinerante",
    texto: "Terraza, sala y tardeo, contado desde dentro para publicar mientras la noche sigue viva.",
    media: [
      {"video": "theroom-make-memories", "w": 960, "h": 540, "alt": "Make Memories", "pie": "Make Memories"},
      {"foto": "theroom-24", "w": 1440, "h": 2560, "alt": "Retrato con flash bajo el neón de The Room"},
      {"foto": "theroom-27", "w": 1440, "h": 2560, "alt": "Sala de The Room llena bajo focos blancos"},
      {"foto": "theroom-29", "w": 1320, "h": 2318, "alt": "Humo rojo sobre la cabina de The Room con los brazos en alto"},
      {"foto": "theroom-30", "w": 1440, "h": 2560, "alt": "Grupo en cabina bajo el neón rojo de The Room"},
      {"foto": "theroom-09", "w": 1320, "h": 2347, "alt": "Sala llena de The Room en unvrs Ibiza bajo la bola de espejos y el neón theroom", "pie": "unvrs Ibiza", "sala": true},
      {"foto": "theroom-01", "w": 1440, "h": 810, "alt": "Terraza de The Room con cañones de CO2 sobre la pista llena"},
      {"video": "theroom-sala", "w": 720, "h": 1280, "alt": ""},
      {"foto": "theroom-06", "w": 1320, "h": 2347, "alt": "Duytsche en la terraza de The Room junto al puerto con cañones de CO2 sobre la pista llena vestida de blanco", "pie": "Duytsche"},
      {"foto": "theroom-02", "w": 1440, "h": 2560, "alt": "Haces de luz en X sobre la sala de The Room en rojo"},
      {"video": "theroom-rojo", "w": 720, "h": 1280, "alt": ""},
    ]
  },
  {
    id: "shark", nombre: "Shark", tipo: "Fiesta itinerante",
    texto: "Sala llena, Halloween y los Premios Ídolo. Flash directo y fondo negro.",
    media: [
      {"foto": "shark-05", "w": 1440, "h": 2560, "alt": "Láseres rosas sobre la pista llena de Shark"},
      {"foto": "shark-01", "w": 1320, "h": 2347, "alt": "AuronPlay con el peluche y el galardón de los Premios Ídolo", "pie": "AuronPlay"},
      {"foto": "shark-03", "w": 1440, "h": 1920, "alt": "Retrato con gafas de sol, trofeo Ídolo y el peluche de Shark"},
      {"foto": "shark-02", "w": 1320, "h": 2347, "alt": "Sala de Shark llena en morado, con tiburones colgando sobre la multitud"},
      {"foto": "shark-04", "w": 1440, "h": 2560, "alt": "Pennywise con globos rojos en Shark Halloween"},
      {"foto": "shark-08", "w": 1320, "h": 2347, "alt": "Retrato con gafas de sol y corbata con el peluche verde de Shark bajo un tiburón colgante"},
      {"foto": "shark-06", "w": 1320, "h": 2347, "alt": "Retrato con flash mordiendo el peluche verde de Shark en la sala"},
      {"foto": "shark-11", "w": 1320, "h": 2347, "alt": "Retrato disfrazado de tigresa con el peluche verde de Shark"},
      {"foto": "shark-09", "w": 1320, "h": 2347, "alt": "Retrato disfrazado con el peluche verde de Shark en la sala"},
      {"foto": "shark-07", "w": 1320, "h": 2347, "alt": "Retrato de Halloween con el peluche verde de Shark"},
      {"foto": "shark-10", "w": 1320, "h": 2347, "alt": "Retrato con el peluche verde de Shark frente al cartel de Shark"},
    ]
  },
  {
    id: "load", nombre: "Load", tipo: "Input, Barcelona",
    texto: "Láseres, cabina y pista, del primer plano al ambiente general.",
    media: [
      {"foto": "load-05", "w": 1320, "h": 2347, "alt": "Retrato bajo el neón azul de Load"},
      {"video": "load-vito-uk", "w": 720, "h": 1280, "alt": "VITO UK", "pie": "VITO UK"},
      {"foto": "load-22", "w": 1440, "h": 2560, "alt": "DJ en cabina bajo el neón de Load en luz azul"},
      {"foto": "load-35", "w": 1440, "h": 2560, "alt": "DJ en cabina en luz azul entre proyecciones en Load"},
      {"video": "load-harvy-valencia", "w": 720, "h": 1280, "alt": "Harvy Valencia", "pie": "Harvy Valencia", "salto": true},
      {"foto": "load-26", "w": 1440, "h": 2560, "alt": "Retrato de dos amigas en Load"},
      {"foto": "load-36", "w": 1440, "h": 2560, "alt": "DJ en cabina frente a la pantalla de Load, en luz roja"},
      {"video": "load-laser", "w": 720, "h": 1280, "alt": "Harvy Valencia", "pie": "Harvy Valencia"},
      {"foto": "load-09", "w": 1320, "h": 2347, "alt": "DJ en cabina en Load en luz azul junto a los reproductores", "salto": true},
      {"foto": "load-10", "w": 1320, "h": 2347, "alt": "Pantalla de Load con VITO (UK) sobre la pista llena en azul"},
      {"foto": "load-21", "w": 1440, "h": 2560, "alt": "VITO (UK) en cabina bajo un abanico de láseres azules en Load", "pie": "VITO UK"},
    ]
  },
  {
    id: "solace", nombre: "Solace", tipo: "Club y terraza",
    texto: "Cartel luminoso, terraza y pista llena. Contenido para que la sala se reconozca al instante.",
    media: [
      {"foto": "solace-23", "w": 1440, "h": 2560, "alt": "Retrato de cuatro amigas con gafas bajo el cartel de Solace"},
      {"foto": "solace-27", "w": 1440, "h": 2560, "alt": "Retrato de tres amigas en la pista de Solace"},
      {"video": "solace-artnologia", "w": 720, "h": 1280, "alt": "Artnologia", "pie": "Artnologia"},
      {"foto": "solace-28", "w": 1440, "h": 2560, "alt": "Rendher se abraza con otro artista en cabina, bajo el cartel de Solace", "pie": "Rendher"},
      {"foto": "solace-06", "w": 1320, "h": 2347, "alt": "Retrato con gorra y camiseta verde frente al cartel de Solace"},
      {"foto": "solace-11", "w": 1320, "h": 2347, "alt": "Sala de Solace bajo el cartel luminoso con la pista llena"},
      {"video": "solace-rendher", "w": 720, "h": 1280, "alt": "Rendher", "pie": "Rendher"},
      {"foto": "solace-12", "w": 1320, "h": 2347, "alt": "DJ en cabina bajo el cartel luminoso de Solace en luz violeta"},
      {"foto": "solace-08", "w": 1320, "h": 2347, "alt": "DJ en cabina bajo el cartel luminoso de Solace"},
      {"video": "solace-gafas", "w": 720, "h": 1280, "alt": ""},
    ]
  },
  {
    id: "dropset", nombre: "Dropset", tipo: "Luz de Gas",
    texto: "Neón, logo sobre la pista y retrato con flash.",
    media: [
      {"video": "dropset-logo", "w": 720, "h": 1280, "alt": "Kaeru", "pie": "Kaeru"},
      {"foto": "dropset-23", "w": 1440, "h": 2560, "alt": "Fran Hernández en cabina entre haces blancos, con la pista llena", "pie": "Fran Hernández"},
      {"foto": "dropset-12", "w": 1440, "h": 2560, "alt": "Retrato de dos amigos con gafas de sol frente al neón azul de Dropset"},
      {"video": "dropset-sala", "w": 720, "h": 1280, "alt": "CRUSY", "pie": "CRUSY"},
      {"foto": "dropset-24", "w": 1440, "h": 2560, "alt": "Simone Liberali en cabina, en un barrido de luz", "pie": "Simone Liberali", "salto": true},
      {"foto": "dropset-25", "w": 1440, "h": 2560, "alt": "Retrato con flash y el brazo en alto bajo el neón de Dropset"},
      {"video": "dropset-foco", "w": 720, "h": 1280, "alt": "Fran Hernández", "pie": "Fran Hernández"},
      {"foto": "dropset-27", "w": 1440, "h": 2560, "alt": "Retrato de Kaeru de perfil con la luz en movimiento, en blanco y negro", "pie": "Kaeru"},
      {"foto": "dropset-22", "w": 1440, "h": 2560, "alt": "Kaeru en cabina entre haces rojos bajo el logo de Dropset", "pie": "Kaeru", "salto": true},
      {"video": "dropset-tokyo", "w": 720, "h": 1280, "alt": ""},
      {"foto": "dropset-03", "w": 1440, "h": 2560, "alt": "Dos DJ en cabina con flash en Dropset"},
      {"foto": "dropset-18", "w": 1440, "h": 2560, "alt": "Fran Hernández en la mesa de mezclas bajo el neón de Dropset", "pie": "Fran Hernández"},
    ]
  },
  {
    id: "la-biblio", nombre: "La Biblio", tipo: "Club en Barcelona",
    texto: "Cabina de neón rosa y pista a rebosar, desde dentro de la producción.",
    media: [
      {"foto": "biblio-14", "w": 1440, "h": 2159, "alt": "Retrato con tres vasos de Martini en La Biblio"},
      {"foto": "biblio-17", "w": 1440, "h": 2560, "alt": "Retrato con flash frente a la cabina de neón de La Biblio"},
      {"video": "biblio-neon", "w": 720, "h": 1280, "alt": ""},
      {"foto": "biblio-16", "w": 1440, "h": 2560, "alt": "Dos amigas haciéndose una foto en La Biblio"},
      {"foto": "biblio-11", "w": 1440, "h": 2560, "alt": "Cabina de neón rosa de La Biblio sobre la pista llena", "salto": true},
      {"foto": "biblio-12", "w": 1440, "h": 2560, "alt": "Dos invitados disfrazados de Spider-Man en La Biblio"},
      {"foto": "biblio-18", "w": 1440, "h": 2560, "alt": "Dos amigas con camisetas de Shark en La Biblio"},
      {"video": "biblio-cabina", "w": 720, "h": 1280, "alt": "", "salto": true},
      {"foto": "biblio-19", "w": 1440, "h": 2560, "alt": "Pista de La Biblio bajo el techo de luces rojas"},
      {"foto": "biblio-01", "w": 1320, "h": 2347, "alt": "Retrato con sombrero rosa frente al cartel Lily Gems en La Biblio"},
      {"foto": "biblio-13", "w": 1440, "h": 2560, "alt": "DJ en cabina con la pista de La Biblio y cañones de CO2 al fondo"},
    ]
  },
  {
    id: "tardet", nombre: "Tardet", tipo: "Tardeo en Sutton",
    texto: "Anillo de luces y aforo completo. Energía de directo, también cuando todavía es de día.",
    media: [
      {"foto": "tardet-12", "w": 1440, "h": 2560, "alt": "La mascota oso del Tardet en la sala de Sutton"},
      {"video": "tardet", "w": 720, "h": 1280, "alt": ""},
      {"foto": "tardet-02", "w": 1440, "h": 2560, "alt": "Artista con micrófono frente al logo luminoso de Tardet"},
      {"foto": "tardet-11", "w": 1440, "h": 2560, "alt": "Artista en el escenario del Tardet entre cañones de CO2, bajo el anillo de luces"},
      {"foto": "tardet-17", "w": 1440, "h": 2560, "alt": "Sala del Tardet llena en luz verde, vista desde arriba"},
      {"foto": "tardet-16", "w": 1440, "h": 2560, "alt": "Sala del Tardet llena en luz verde, bajo el anillo de luces"},
      {"video": "tardet-confeti", "w": 720, "h": 1280, "alt": ""},
      {"foto": "tardet-14", "w": 1440, "h": 2560, "alt": "Retrato con una lata de rebujito en el Tardet"},
      {"foto": "tardet-04", "w": 1440, "h": 810, "alt": "Sala ancha del Tardet en Sutton bajo el anillo de luces verde"},
      {"foto": "tardet-05", "w": 1440, "h": 2560, "alt": "Anillo de luces blanco sobre el público del Tardet en Sutton"},
      {"video": "tardet-concierto", "w": 720, "h": 1280, "alt": "Henry Méndez", "pie": "Henry Méndez"},
    ]
  },
  {
    id: "el-cel-vic", nombre: "El Cel Vic", tipo: "Club en Gurb, Osona",
    texto: "Directo, confeti y láseres. Escenario y público en una misma narrativa.",
    media: [
      {"foto": "elcelvic-11", "w": 1440, "h": 2160, "alt": "Confeti y láseres rosas sobre la pista llena de El Cel Vic"},
      {"foto": "elcelvic-13", "w": 1440, "h": 2560, "alt": "Pista de El Cel Vic en rojo y rosa, con haces de luz sobre el público"},
      {"foto": "elcelvic-01", "w": 1440, "h": 2560, "alt": "Cantante en directo con micrófono en El Cel Vic"},
      {"foto": "elcelvic-19", "w": 1440, "h": 2160, "alt": "DJ en cabina a contraluz azul en El Cel Vic", "salto": true},
      {"foto": "elcelvic-15", "w": 1440, "h": 2560, "alt": "Neón de Saturno entre haces azules en El Cel Vic"},
      {"foto": "elcelvic-20", "w": 1440, "h": 2560, "alt": "Cuatro amigas bajo la carpa de El Cel Vic"},
      {"video": "elcelvic-directo", "w": 720, "h": 1280, "alt": "Lírico", "pie": "Lírico", "salto": true},
      {"foto": "elcelvic-18", "w": 1440, "h": 2560, "alt": "Retrato de grupo bajo el neón rojo de Charlie's"},
      {"foto": "elcelvic-12", "w": 1440, "h": 2160, "alt": "DJ en cabina en luz violeta en El Cel Vic"},
      {"video": "elcelvic-cabina", "w": 720, "h": 1280, "alt": ""},
    ]
  },
  {
    id: "terapya", nombre: "Terapya", tipo: "Club y terraza",
    texto: "Neón verde, terraza y pista llena.",
    media: [
      {"foto": "terapya-19", "w": 1440, "h": 2560, "alt": "Dos amigas bajo el neón verde de Terapya, con el DJ detrás"},
      {"video": "terapya-aiiviik", "w": 720, "h": 1280, "alt": "AIIVIIK", "pie": "AIIVIIK"},
      {"foto": "terapya-15", "w": 1440, "h": 2560, "alt": "Tres amigos en cabina bajo el neón de Terapya"},
      {"foto": "terapya-12", "w": 1440, "h": 2560, "alt": "Dos amigas de fiesta frente a los cañones de CO2 en Terapya", "salto": true},
      {"foto": "terapya-14", "w": 1440, "h": 2560, "alt": "Cabina de Terapya en medio de la pista llena, vista desde arriba"},
      {"foto": "terapya-17", "w": 1440, "h": 2560, "alt": "DJ con gorra tras la mesa, con el neón verde de Terapya al fondo"},
      {"video": "terapya-cabina", "w": 720, "h": 1280, "alt": "", "salto": true},
      {"foto": "terapya-20", "w": 1440, "h": 2560, "alt": "Retrato con sombrero vaquero y un peluche gigante en Terapya"},
      {"foto": "terapya-01", "w": 1440, "h": 2560, "alt": "Sala de Terapya con láseres verdes y CO2 sobre la pista"},
      {"video": "terapya-neon", "w": 720, "h": 1280, "alt": ""},
    ]
  },
  {
    id: "eventos", nombre: "Otros eventos", tipo: "Deporte y marcas",
    texto: "Arenas, deporte, festivales y activaciones de marca.",
    media: [
      {"foto": "eventos-02", "w": 1320, "h": 2347, "alt": "Arena de gran formato con pirotecnia y pantallas sobre el público"},
      {"video": "eventos-manos", "w": 720, "h": 1280, "alt": ""},
      {"foto": "eventos-01", "w": 1320, "h": 2347, "alt": "Arena de esports con pantalla gigante y haces azules sobre el público"},
      {"foto": "eventos-03", "w": 1440, "h": 2560, "alt": "Evento de pádel con una pelota gigante junto a la pista", "salto": true},
      {"foto": "eventos-15", "w": 1440, "h": 2161, "alt": "Brindis entre amigas bajo un neón azul"},
      {"foto": "eventos-12", "w": 1440, "h": 2560, "alt": "DJ en cabina bajo una línea de focos ámbar"},
      {"video": "eventos-cabina", "w": 720, "h": 1280, "alt": "", "salto": true},
      {"foto": "eventos-11", "w": 1440, "h": 2560, "alt": "Pista llena vista desde la cabina en Jetlag"},
      {"foto": "eventos-17", "w": 1440, "h": 2560, "alt": "La pista de Jetlag en azul, vista desde detrás de la cabina"},
      {"video": "eventos-rosa", "w": 720, "h": 1280, "alt": ""},
    ]
  },
];
