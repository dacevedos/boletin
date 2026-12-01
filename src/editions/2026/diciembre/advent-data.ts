import type { AdventActivity } from "./advent-model";

// Solo el servidor entrega las actividades cuya fecha ya llegó.
export const adventActivities: readonly AdventActivity[] = [
  { day: 1, title: "Buñuelo + natilla", description: "Empezamos diciembre compartiendo dos sabores de nuestra Navidad." },
  { day: 2, title: "Gracias, de corazón", description: "Escribe un mensaje anónimo de agradecimiento a un compañero." },
  { day: 3, title: "Kahoot: películas navideñas con emojis", description: "Descifra los emojis y demuestra cuánto sabes de cine navideño.", prize: true },
  { day: 4, title: "Evento AgradeSer", description: "Nos encontramos en AgradeSer para celebrar y agradecer juntos." },
  { day: 7, title: "Encuentra las 10 diferencias", description: "Pon a prueba tu atención y encuentra las diez diferencias.", prize: true },
  { day: 9, title: "Bingo navideño", description: "Comparte un bingo lleno de espíritu navideño con el equipo.", prize: true },
  { day: 10, title: "Accesorio navideño creativo", description: "Lleva tu accesorio navideño más creativo y comparte tu idea.", prize: true },
  { day: 11, title: "Desafío de palabras navideñas", description: "Ordena las letras y descubre las palabras navideñas: TANILAL y ÑANAVID.", prize: true },
  { day: 14, title: "Sopa de letras navideña", description: "Encuentra las palabras escondidas y completa el reto navideño.", prize: true },
  { day: 15, title: "Novena en la planta de bolsos", description: "Compartimos la novena de la planta de bolsos." },
  { day: 16, title: "Origami navideño", description: "Dale forma a la Navidad con papel y un poco de creatividad." },
  { day: 17, title: "Charadas navideñas", description: "Actúa sin hablar y ayuda a tu equipo a adivinar la escena navideña.", prize: true },
  { day: 18, title: "Adivina el villancico", description: "Escucha unos segundos de la canción y descubre qué villancico está sonando.", prize: true },
  { day: 21, title: "Actividad por confirmar", description: "Pronto compartiremos el plan de este día.", pending: true },
  { day: 22, title: "Un deseo para nuestra gerencia", description: "Comparte un deseo para la gerencia en el próximo año." },
  { day: 23, title: "Actividad de regalos", description: "Nos reunimos para compartir la actividad de regalos del equipo." },
];
