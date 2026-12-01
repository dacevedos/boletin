import type { DecemberEvent } from "./calendar-model";

const travel = "https://www.medellin.travel/navidad-2026/";
const culture = "https://www.medellin.gov.co/es/?p=594649";
const centre = "https://www.medellin.gov.co/es/sala-de-prensa/noticias/el-centro-de-medellin-tendra-navidad-con-ferias-de-servicios-actividades-para-familias-y-recorridos-guiados/";

// Los datos personales y las fotografías permanecen protegidos por sesión.
export const decemberBirthdays: readonly {
  name: string; day: number; photo?: string; emoji?: string;
  photoFrame?: { x: number; y: number; zoom: number; ratio: string };
}[] = [
  { name: "Damarys Gallo Mesa", day: 2, photo: "/assets/2026/12-diciembre/cumpleanos/damarys-gallo.webp", photoFrame: { x: 44, y: 57, zoom: 1.9, ratio: "3 / 4" } },
  { name: "Juan David Salas Castaño", day: 3, photo: "/assets/2026/12-diciembre/cumpleanos/juan-david-salas.webp", photoFrame: { x: 56, y: 44, zoom: 2.7, ratio: "1080 / 1660" } },
  { name: "Laura Osorio Ripe", day: 5, photo: "/assets/2026/12-diciembre/cumpleanos/laura-osorio.webp", photoFrame: { x: 50, y: 33, zoom: 1.8, ratio: "1080 / 1195" } },
  { name: "Mary Luz Perez Perez", day: 9, emoji: "🧑🏻" },
  { name: "Sergio Andres Suarez Lujan", day: 10, photo: "/assets/2026/12-diciembre/cumpleanos/sergio-suarez.webp", photoFrame: { x: 58, y: 52, zoom: 1.8, ratio: "1080 / 1972" } },
  { name: "Andres Luis Vargas Baena", day: 14, photo: "/assets/2026/12-diciembre/cumpleanos/andres-vargas.webp", photoFrame: { x: 36.5, y: 22, zoom: 2.7, ratio: "3023 / 4031" } },
  { name: "Ronald Alonso Gallego Rojas", day: 19, photo: "/assets/2026/12-diciembre/cumpleanos/ronald-gallego.webp", photoFrame: { x: 66, y: 60, zoom: 2.6, ratio: "1159 / 869" } },
  { name: "Humberto Restrepo Velez", day: 24, photo: "/assets/2026/12-diciembre/cumpleanos/humberto-restrepo.webp", photoFrame: { x: 55, y: 24, zoom: 2.5, ratio: "350 / 434" } },
  { name: "Brayan Asdrúbal Hoyos Gomez", day: 27, emoji: "👨🏻‍🦲" },
  { name: "Jonatan David Tirado Alvarez", day: 31, photo: "/assets/2026/12-diciembre/cumpleanos/jonatan-tirado.webp", photoFrame: { x: 43, y: 40, zoom: 1.5, ratio: "747 / 1280" } },
];

type DecemberMeme = { id: string; title: string } & (
  { kind: "image"; image: string; alt: string } |
  { kind: "video"; video: string; poster: string; description: string }
);

export const decemberMemes: readonly DecemberMeme[] = [
  { id: "chatgpt", kind: "video", title: "Un aliado de último momento.", video: "/assets/2026/12-diciembre/memes/chatgpt.mp4", poster: "/assets/2026/12-diciembre/memes/chatgpt-poster.webp", description: "Mi jefe: «¿Puedes encargarte de esto?». Yo esperando a que se vaya para consultar a ChatGPT." },
];

export const decemberNews = [
  {
    category: "LUCES QUE NOS ENCUENTRAN",
    title: "Nueve culturas. Una ciudad que brilla.",
    description: "Los Alumbrados EPM 2026 proponen un recorrido por nueve culturas del mundo. Una invitación a descubrir otras formas de celebrar y a encontrarnos alrededor de la luz.",
    source: "EPM", href: "https://www.epm.com.co/institucional/alumbrados-epm-2026/",
    icon: "star", color: "pine",
    image: "/assets/2026/12-diciembre/noticias/alumbrados.webp",
    alt: "Visualización oficial de los Alumbrados EPM 2026, con figuras y luces de colores.",
    credit: "Imagen: EPM",
  },
  {
    category: "LA NAVIDAD SALE AL PARQUE",
    title: "La cultura también es un regalo.",
    description: "Música, coros, actividades familiares y Cascanueces llegan a distintos espacios de Medellín. Diciembre trae nuevas razones para salir y disfrutar la ciudad en compañía.",
    source: "Alcaldía de Medellín", href: culture, icon: "spark", color: "wine",
    image: "/assets/2026/12-diciembre/noticias/cultura.webp",
    alt: "Desfile de Mitos y Leyendas en Medellín, parte de la programación cultural navideña.",
    credit: "Foto: Alcaldía de Medellín",
  },
  {
    category: "VOLVER A MIRAR EL CENTRO",
    title: "Un paseo entre luces e historias.",
    description: "El Centro reúne actividades para las familias y recorridos guiados entre sus lugares emblemáticos. Un plan para caminar, reconocer nuestra historia y compartir la temporada.",
    source: "Alcaldía de Medellín", href: centre, icon: "house", color: "gold",
    image: "/assets/2026/12-diciembre/noticias/centro.webp",
    alt: "Personas compartiendo velitas en la Plazoleta de Botero, en el Centro de Medellín.",
    credit: "Foto: Alcaldía de Medellín",
  },
] as const;

export const decemberBooks = [
  {
    title: "Los ojos del perro siberiano", author: "Antonio Santa Ana",
    recommender: "Sara Maria Chavez Herrera", category: "VÍNCULOS QUE IMPORTAN",
    description: "Dos hermanos, un perro y las preguntas que una familia prefiere callar. Una historia breve sobre la empatía y el valor de acercarnos al otro.",
    image: "/assets/2026/12-diciembre/libros/siberiano.jpg",
    href: "https://www.normainfantilyjuvenil.com/ar/libro/los-ojos-del-perro-siberiano",
  },
  {
    title: "La ladrona de libros", author: "Markus Zusak",
    recommender: "Paulina Garcia Aristizabal", category: "EL PODER DE LAS PALABRAS",
    description: "En la Alemania de la Segunda Guerra Mundial, Liesel encuentra en los libros un refugio. Una novela sobre las palabras y los lazos que nos sostienen.",
    image: "/assets/2026/12-diciembre/libros/ladrona.jpg",
    href: "https://isbn.bnp.gob.pe/catalogo.php?mode=detalle&nt=77360",
  },
  {
    title: "El juego de Ender", author: "Orson Scott Card",
    recommender: "Yeison Leonidas Mesa Guisao", category: "IMAGINAR OTROS MUNDOS",
    description: "Ender es elegido para una escuela militar fuera de la Tierra. Entre juegos y estrategia, esta aventura de ciencia ficción pone a prueba lo que entendemos por ganar.",
    image: "/assets/2026/12-diciembre/libros/ender.jpg",
    href: "https://www.penguinrandomhouse.com/books/591852/el-juego-de-ender--enders-game-by-orson-scott-card/",
  },
] as const;

export const decemberMusic = [
  { title: "Pony", image: "/assets/2026/12-diciembre/musica/pony.webp", alt: "Imagen del video de Pony", artist: "Ginuwine", recommender: "Jonatan David Tirado Alvarez", mood: "Un clásico con mucho groove.", color: "wine", href: "https://www.youtube.com/watch?v=lbnoG2dsUk0" },
  { title: "Don’t Speak", image: "/assets/2026/12-diciembre/musica/dont-speak.webp", alt: "Imagen del video de Don’t Speak", artist: "No Doubt", recommender: "Juan David Salas Castaño", mood: "De esas que todos terminamos cantando.", color: "pine", href: "https://www.youtube.com/watch?v=TR3Vdo5etCQ" },
  { title: "Como Antes", image: "/assets/2026/12-diciembre/musica/como-antes.webp", alt: "Imagen del video de Como Antes", artist: "Rels B", recommender: "Cristian David Rojas Ceballos", mood: "Un poco de nostalgia para el camino.", color: "gold", href: "https://www.youtube.com/watch?v=t1xTr4R7gqQ" },
  { title: "Blue (Da Ba Dee)", image: "/assets/2026/12-diciembre/musica/blue.webp", alt: "Imagen del video de Blue (Da Ba Dee)", artist: "Eiffel 65", recommender: "Paulina Garcia Aristizabal", mood: "Volumen arriba, volvemos a los noventa.", color: "blue", href: "https://www.youtube.com/watch?v=68ugkg9RePc" },
  { title: "The One That Got Away", image: "/assets/2026/12-diciembre/musica/the-one-that-got-away.webp", alt: "Imagen del video de The One That Got Away", artist: "Katy Perry", recommender: "Maria Jose Vargas Moreno", mood: "Pop para cantar con el corazón.", color: "wine", href: "https://www.youtube.com/watch?v=Ahha3Cqe_fk" },
  { title: "Quédate Esta Noche", image: "/assets/2026/12-diciembre/musica/quedate-esta-noche.webp", alt: "Imagen del video de Quédate Esta Noche", artist: "J GABRIEL C GAMARRA", recommender: "Elkin Alonso López Herrera", mood: "Una canción para quedarse un rato más.", color: "pine", href: "https://www.youtube.com/watch?v=4rdyrt4UZ1w" },
] as const;

export const decemberPlaces = [
  { name: "Café Cliché – El Nogal", image: "/assets/2026/12-diciembre/lugares/cafe-cliche.webp", alt: "Interior de Café Cliché, en Medellín.", imageCredit: "Restaurant Guru", imageSource: "https://es.restaurantguru.com/CAFe-CLICHe-Medellin", tag: "UNA PAUSA CON CAFÉ", icon: "coffee", description: "La recomendación para sentarse, pedir un café y darle tiempo a una buena conversación.", query: "Café Cliché El Nogal Medellín", color: "gold" },
  { name: "La Pascasia", image: "/assets/2026/12-diciembre/lugares/la-pascasia.webp", alt: "Espacio cultural La Pascasia, en Medellín.", imageCredit: "Comfama", imageSource: "https://www.comfama.com/convenios/cultura/la-pascasia", tag: "UN ENCUENTRO CON LA CULTURA", icon: "spark", description: "Una opción del equipo para darle espacio al arte y a los encuentros en la ciudad.", query: "La Pascasia Medellín", color: "wine" },
  { name: "El Acontista", image: "/assets/2026/12-diciembre/lugares/el-acontista.webp", alt: "Librería, café y restaurante El Acontista.", imageCredit: "El Acontista", imageSource: "https://elacontista.com/quienes-somos/", tag: "ENTRE LIBROS Y CHARLAS", icon: "book", description: "Para quienes disfrutan un plan que empieza con una conversación y sigue entre historias.", query: "El Acontista Medellín", color: "pine" },
  { name: "Metropole Beer Lab", image: "/assets/2026/12-diciembre/lugares/metropole.webp", alt: "Metropole Beer Lab, en Medellín.", imageCredit: "Medellin.com / @metropolebeerlab", imageSource: "https://medellin.com/es/que-hacer-en-el-poblado/", tag: "EL PLAN DESPUÉS DEL TRABAJO", icon: "glass", description: "Otra propuesta para reunirse con amigos y cerrar el día compartiendo una buena charla.", query: "Metropole Beer Lab Medellín", color: "gold" },
  { name: "Mad Radio Medellín", image: "/assets/2026/12-diciembre/lugares/mad-radio.webp", alt: "Sesión de DJ grabada en Mad Radio Medellín.", imageCredit: "Mad Radio Medellín / YouTube", imageSource: "https://www.youtube.com/watch?v=U1hMfiF0jZ4", tag: "NOS ENCONTRAMOS CON MÚSICA", icon: "record", description: "Una recomendación para quienes buscan que la música acompañe el encuentro.", query: "Mad Radio Medellín", color: "pine" },
  { name: "La Gatoria Cat Cafe", image: "/assets/2026/12-diciembre/lugares/la-gatoria.webp", alt: "La Gatoria Cat Cafe, en Laureles, Medellín.", imageCredit: "Laureles Medellín", imageSource: "https://laurelesmedellin.com/place/la-gatoria/", tag: "UN PLAN CON OTRA COMPAÑÍA", icon: "cat", description: "El café gatuno que el equipo propone descubrir este mes. Una pausa para cambiar de ambiente.", query: "La Gatoria Cat Cafe Medellín", color: "wine" },
] as const;

export const placesRecommender = "Cristian David Rojas Ceballos";

export const decemberMovies = [
  { title: "En busca de la felicidad", original: "The Pursuit of Happyness", category: "DRAMA", description: "Un padre y su hijo afrontan las dificultades sin perder la esperanza en un nuevo comienzo.", image: "/assets/2026/12-diciembre/peliculas/felicidad-poster.webp", href: "https://www.sonypictures.com/movies/thepursuitofhappyness" },
  { title: "La isla siniestra", original: "Shutter Island", category: "SUSPENSO", description: "Una investigación en una isla remota abre un misterio en el que nada parece seguro.", image: "/assets/2026/12-diciembre/peliculas/isla-siniestra-poster.webp", href: "https://www.paramount.com/movies/shutter-island" },
  { title: "El experimento", original: "The Experiment", category: "DRAMA · SUSPENSO", description: "Un experimento que recrea una prisión lleva a sus participantes a situaciones límite.", image: "/assets/2026/12-diciembre/peliculas/experimento-poster.webp", href: "https://www.sonypictures.com/movies/theexperiment" },
  { title: "Búsqueda implacable", original: "Taken", category: "ACCIÓN", description: "Un exagente recurre a sus habilidades para encontrar a su hija, secuestrada en París.", image: "/assets/2026/12-diciembre/peliculas/busqueda-implacable-poster.webp", href: "https://www.20thcenturystudios.com/movies/taken", recommender: "Andres Felipe Rojas Rojas" },
] as const;

export const decemberEvents: readonly DecemberEvent[] = [
  { id: "corredor", title: "Corredor Navideño", start: 1, end: 31, time: "6:00 p. m.–12:00 a. m.", location: "Avenida Regional y Parques del Río", kind: "ciudad", href: travel },
  { id: "centro-1", title: "Recorrido patrimonial por el Centro", start: 1, time: "6:00–8:00 p. m.", location: "Plaza Botero hasta Teatro Pablo Tobón Uribe", kind: "ciudad", href: centre },
  { id: "deseos", title: "Parque Cultural Navideño", start: 3, end: 6, time: "Desde las 6:00 p. m.", location: "Parque de los Deseos", kind: "ciudad", href: culture },
  { id: "infantil", title: "Festival Infantil de Navidad", start: 4, end: 6, time: "10:00 a. m.–6:00 p. m.", location: "Parque Norte · consulta disponibilidad de pases", kind: "ciudad", href: "https://www.medellin.gov.co/es/?p=592391" },
  { id: "acordeones", title: "Entre cuerdas y acordeones", start: 5, end: 6, time: "2:00–6:00 p. m.", location: "Parque de Berrío", kind: "ciudad", href: travel },
  { id: "velitas", title: "Día de las Velitas", start: 7, location: "Una tradición para compartir", kind: "tradicion", href: "https://colombia.co/turismo/ferias-y-fiestas-en-colombia/por-que-celebramos-el-dia-de-las-velitas-colombia" },
  { id: "inmaculada", title: "Inmaculada Concepción", start: 8, location: "Festivo nacional", kind: "festivo", href: "https://www.bancoagrario.gov.co/system/files/2026-02/calendario_eventos_web.pdf" },
  { id: "bailables", title: "Bailables de Cuadra", start: 9, time: "5:00–11:00 p. m.", location: "Museo de Antioquia · Medellín Music Lab", kind: "ciudad", href: culture },
  { id: "centro-11", title: "Recorrido patrimonial por el Centro", start: 11, time: "6:00–8:00 p. m.", location: "Parque Bolívar, Junín y avenida La Playa", kind: "ciudad", href: centre },
  { id: "ballet-11", title: "Ballet Cascanueces", start: 11, location: "Parque Biblioteca Santo Domingo Savio", kind: "ciudad", href: culture },
  { id: "ballet-12", title: "Ballet Cascanueces", start: 12, location: "Parque de La Floresta", kind: "ciudad", href: culture },
  { id: "ballet-13", title: "Ballet Cascanueces", start: 13, location: "Parque Biblioteca Gabriel García Márquez", kind: "ciudad", href: culture },
  { id: "centro-15", title: "Recorrido patrimonial por el Centro", start: 15, time: "6:00–8:00 p. m.", location: "Avenida La Playa hasta Plaza Botero", kind: "ciudad", href: centre },
  { id: "novenas-rio", title: "Novenas y programación artística", start: 16, end: 23, time: "7:00 p. m.", location: "Puente que conecta con la plazoleta de Niebla de EPM", kind: "ciudad", href: travel },
  { id: "novenas", title: "Novena de Aguinaldos", start: 16, end: 24, location: "Nueve noches para encontrarnos", kind: "tradicion", href: "https://www.senalcolombia.tv/novena-de-aguinaldos-colombiana-completa" },
  { id: "nochebuena", title: "Nochebuena", start: 24, location: "Una noche para compartir", kind: "tradicion" },
  { id: "navidad", title: "Navidad", start: 25, location: "Festivo nacional · ¡Feliz Navidad!", kind: "festivo", href: "https://www.bancoagrario.gov.co/system/files/2026-02/calendario_eventos_web.pdf" },
  { id: "fin-de-ano", title: "Despedimos el 2026", start: 31, location: "Gracias por un año de historias compartidas", kind: "tradicion" },
];
