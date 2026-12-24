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
      {"foto": "theroom-01", "w": 1440, "h": 810, "alt": "Terraza de The Room con cañones de CO2 sobre la pista llena"},
      {"foto": "theroom-06", "w": 1320, "h": 2347, "alt": "Duytsche en la terraza de The Room junto al puerto con cañones de CO2 sobre la pista llena vestida de blanco", "pie": "Duytsche"},
      {"foto": "theroom-07", "w": 1320, "h": 2347, "alt": "Jerry V en cabina en The Room bajo el neón rojo theroom sobre la pista llena", "pie": "Jerry V"},
      {"foto": "theroom-03", "w": 1440, "h": 2560, "alt": "Retrato con flash y abanico rojo mirando a cámara en The Room"},
      {"video": "theroom-make-memories", "w": 960, "h": 540, "alt": "Make Memories", "pie": "Make Memories"},
      {"foto": "theroom-05", "w": 1440, "h": 2560, "alt": "Retrato con flash en la sala de The Room"},
      {"foto": "theroom-08", "w": 1320, "h": 2347, "alt": "Llavero The Room Airlines en primer plano al atardecer en The Room"},
      {"foto": "theroom-09", "w": 1320, "h": 2347, "alt": "Sala llena de The Room en unvrs Ibiza bajo la bola de espejos y el neón theroom", "pie": "unvrs Ibiza", "sala": true},
      {"foto": "theroom-04", "w": 1440, "h": 810, "alt": "Atardecer en The Room con humo rosa sobre la multitud"},
      {"foto": "theroom-02", "w": 1440, "h": 2560, "alt": "Haces de luz en X sobre la sala de The Room en rojo"},
      {"video": "theroom-sala", "w": 720, "h": 1280, "alt": ""},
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
      {"foto": "load-02", "w": 1440, "h": 2560, "alt": "Harvy Valencia en cabina en Load bajo láseres rojos sobre la pista llena", "pie": "Harvy Valencia"},
      {"foto": "load-01", "w": 1440, "h": 2560, "alt": "Abanico de láseres azules sobre la pista de Load"},
      {"foto": "load-05", "w": 1320, "h": 2347, "alt": "Retrato bajo el neón azul de Load"},
      {"foto": "load-10", "w": 1320, "h": 2347, "alt": "Pantalla de Load con VITO (UK) sobre la pista llena en azul"},
      {"video": "load-vito-uk", "w": 720, "h": 1280, "alt": "VITO UK", "pie": "VITO UK"},
      {"foto": "load-07", "w": 1320, "h": 2347, "alt": "DJ con auriculares en cabina frente al neón azul de Load"},
      {"foto": "load-09", "w": 1320, "h": 2347, "alt": "DJ en cabina en Load en luz azul junto a los reproductores"},
      {"foto": "load-08", "w": 1320, "h": 2347, "alt": "Retrato de dos artistas en Load en luz azul"},
      {"foto": "load-04", "w": 1440, "h": 2560, "alt": "DJ en cabina junto a una pantalla rosa en Load"},
      {"foto": "load-03", "w": 1440, "h": 2560, "alt": "Retrato de día con gorro y gafas en Load"},
      {"video": "load-harvy-valencia", "w": 720, "h": 1280, "alt": "Harvy Valencia", "pie": "Harvy Valencia"},
    ]
  },
  {
    id: "solace", nombre: "Solace", tipo: "Club y terraza",
    texto: "Cartel luminoso, terraza y pista llena. Contenido para que la sala se reconozca al instante.",
    media: [
      {"foto": "solace-13", "w": 1320, "h": 2347, "alt": "DJ en cabina bajo el cartel luminoso de Solace en luz ámbar"},
      {"foto": "solace-07", "w": 1320, "h": 2347, "alt": "Sala de Solace en luz ámbar bajo el cartel luminoso con la pista llena"},
      {"foto": "solace-01", "w": 1440, "h": 2560, "alt": "DJ en cabina bajo el cartel luminoso de Solace"},
      {"foto": "solace-12", "w": 1320, "h": 2347, "alt": "DJ en cabina bajo el cartel luminoso de Solace en luz violeta"},
      {"video": "solace-artnologia", "w": 720, "h": 1280, "alt": "Artnologia", "pie": "Artnologia"},
      {"foto": "solace-04", "w": 1440, "h": 2560, "alt": "DJ en la terraza de Solace al atardecer, con palmeras"},
      {"foto": "solace-05", "w": 1440, "h": 2560, "alt": "Terraza de Solace llena de día"},
      {"foto": "solace-09", "w": 1320, "h": 2347, "alt": "DJ con gorro en cabina bajo el cartel luminoso de Solace"},
      {"foto": "solace-15", "w": 1320, "h": 2347, "alt": "Dos DJs en cabina bajo el cartel luminoso de Solace"},
      {"foto": "solace-06", "w": 1320, "h": 2347, "alt": "Retrato con gorra y camiseta verde frente al cartel de Solace"},
      {"foto": "solace-03", "w": 1440, "h": 2560, "alt": "Sala de Solace en luz ámbar con la pista llena"},
      {"foto": "solace-08", "w": 1320, "h": 2347, "alt": "DJ en cabina bajo el cartel luminoso de Solace"},
      {"foto": "solace-10", "w": 1320, "h": 2347, "alt": "Retrato de tres amigas con flash en Solace"},
      {"video": "solace-rendher", "w": 720, "h": 1280, "alt": "Rendher", "pie": "Rendher"},
      {"foto": "solace-14", "w": 1320, "h": 2347, "alt": "Sala de Solace en luz ámbar bajo el cartel luminoso"},
      {"foto": "solace-11", "w": 1320, "h": 2347, "alt": "Sala de Solace bajo el cartel luminoso con la pista llena"},
    ]
  },
  {
    id: "dropset", nombre: "Dropset", tipo: "Luz de Gas",
    texto: "Neón, logo sobre la pista y retrato con flash.",
    media: [
      {"foto": "dropset-01", "w": 1440, "h": 2560, "alt": "Logo luminoso de Dropset entre haces blancos y bolas de espejo"},
      {"foto": "dropset-02", "w": 1440, "h": 2560, "alt": "Logo de Dropset en rojo y azul sobre la pista"},
      {"foto": "dropset-06", "w": 1320, "h": 2347, "alt": "Retrato bailando con el brazo en alto frente al neón azul de Dropset"},
      {"foto": "dropset-07", "w": 1320, "h": 2347, "alt": "Logo de Dropset entre haces blancos y bolas de espejo sobre la pista llena"},
      {"foto": "dropset-04", "w": 1440, "h": 2560, "alt": "DJ en cabina bajo el neón rojo de Dropset"},
      {"foto": "dropset-03", "w": 1440, "h": 2560, "alt": "Dos DJ en cabina con flash en Dropset"},
      {"video": "dropset-crusy", "w": 720, "h": 1280, "alt": "CRUSY", "pie": "CRUSY"},
      {"foto": "dropset-05", "w": 1320, "h": 2347, "alt": "Logo de Dropset entre haces rojos y bolas de espejo sobre la pista"},
      {"foto": "dropset-08", "w": 1320, "h": 2347, "alt": "Pareja bailando con flash en Dropset"},
    ]
  },
  {
    id: "la-biblio", nombre: "La Biblio", tipo: "Club en Barcelona",
    texto: "Cabina de neón rosa y pista a rebosar, desde dentro de la producción.",
    media: [
      {"foto": "biblio-01", "w": 1320, "h": 2347, "alt": "Retrato con sombrero rosa frente al cartel Lily Gems en La Biblio"},
      {"foto": "biblio-02", "w": 1320, "h": 2347, "alt": "Retrato con piruletas de corazón frente al neón rosa de La Biblio"},
      {"foto": "biblio-03", "w": 1320, "h": 2347, "alt": "Cabina de La Biblio Havana Club en luz azul sobre la pista llena"},
      {"foto": "biblio-04", "w": 1320, "h": 1650, "alt": "Cabina de La Biblio Havana Club en luz morada sobre la pista llena"},
      {"foto": "biblio-05", "w": 1320, "h": 2347, "alt": "DJ en cabina en blanco y negro frente a la pista de La Biblio"},
    ]
  },
  {
    id: "tardet", nombre: "Tardet", tipo: "Tardeo en Sutton",
    texto: "Anillo de luces y aforo completo. Energía de directo, también cuando todavía es de día.",
    media: [
      {"foto": "tardet-04", "w": 1440, "h": 810, "alt": "Sala ancha del Tardet en Sutton bajo el anillo de luces verde"},
      {"foto": "tardet-05", "w": 1440, "h": 2560, "alt": "Anillo de luces blanco sobre el público del Tardet en Sutton"},
      {"foto": "tardet-01", "w": 1440, "h": 2560, "alt": "Cañones de CO2 sobre la pista llena del Tardet, bajo el anillo de luces"},
      {"video": "tardet-confeti", "w": 720, "h": 1280, "alt": ""},
      {"foto": "tardet-02", "w": 1440, "h": 2560, "alt": "Artista con micrófono frente al logo luminoso de Tardet"},
      {"foto": "tardet-03", "w": 1440, "h": 2560, "alt": "Mascota oso de Tardet en la sala de Sutton en luz verde"},
      {"video": "tardet", "w": 720, "h": 1280, "alt": ""},
    ]
  },
  {
    id: "el-cel-vic", nombre: "El Cel Vic", tipo: "Club en Gurb, Osona",
    texto: "Directo, confeti y láseres. Escenario y público en una misma narrativa.",
    media: [
      {"foto": "elcelvic-01", "w": 1440, "h": 2560, "alt": "Cantante en directo con micrófono en El Cel Vic"},
      {"foto": "elcelvic-02", "w": 1440, "h": 2160, "alt": "Confeti y láseres sobre la pista de El Cel Vic"},
      {"foto": "elcelvic-03", "w": 1440, "h": 2160, "alt": "Truss circular en rosa y láseres azules sobre la pista de El Cel Vic"},
    ]
  },
  {
    id: "terapya", nombre: "Terapya", tipo: "Club y terraza",
    texto: "Neón verde, terraza y pista llena.",
    media: [
      {"foto": "terapya-03", "w": 1440, "h": 2560, "alt": "Retrato con flash bajo el neón verde de Terapya"},
      {"foto": "terapya-01", "w": 1440, "h": 2560, "alt": "Sala de Terapya con láseres verdes y CO2 sobre la pista"},
      {"foto": "terapya-02", "w": 1440, "h": 2560, "alt": "Terraza de Terapya a la hora azul entre palmeras"},
      {"video": "terapya-neon-co2", "w": 720, "h": 1280, "alt": ""},
      {"video": "terapya-aiiviik", "w": 720, "h": 1280, "alt": "AIIVIIK", "pie": "AIIVIIK"},
    ]
  },
  {
    id: "eventos", nombre: "Otros eventos", tipo: "Deporte y marcas",
    texto: "Arenas, deporte, festivales y activaciones de marca.",
    media: [
      {"foto": "eventos-02", "w": 1320, "h": 2347, "alt": "Arena de gran formato con pirotecnia y pantallas sobre el público"},
      {"foto": "eventos-01", "w": 1320, "h": 2347, "alt": "Arena de esports con pantalla gigante y haces azules sobre el público"},
      {"foto": "eventos-03", "w": 1440, "h": 2560, "alt": "Evento de pádel con una pelota gigante junto a la pista"},
      {"foto": "eventos-04", "w": 1440, "h": 2560, "alt": "Cabina de DJ en SNTK bajo luz magenta"},
    ]
  },
];
