import type { AdventActivity } from "./advent-model";

// Solo el servidor entrega las actividades cuya fecha ya llegó.
export const adventActivities: readonly AdventActivity[] = [
  { day: 1, title: "Buñuelo", description: "Empezamos diciembre compartiendo un buñuelo con el equipo." },
  { day: 2, title: "Ruleta Navideña", description: "Gira la ruleta y descubre la sorpresa navideña." },
  { day: 3, title: "Encuentra las 20 diferencias navideñas", description: "Pon a prueba tu atención y encuentra las veinte diferencias." },
  { day: 7, title: "Bingo Bailable", description: "La música y el baile se encuentran en nuestro bingo navideño." },
  { day: 9, title: "Accesorio navideño creativo", description: "Lleva tu accesorio navideño más creativo y comparte tu idea." },
  { day: 10, title: "Ordena las palabras navideñas", description: "Ordena las letras y descubre las palabras de Navidad." },
  { day: 11, title: "Sopa de letras navideña", description: "Encuentra las palabras escondidas y completa el reto navideño." },
  // El 14 y el 15 se mantienen sin actividad asignada.
  { day: 16, title: "Origami Navideño", description: "Dale forma a la Navidad con papel y un poco de creatividad." },
  { day: 17, title: "Charadas navideñas", description: "Actúa sin hablar y ayuda a tu equipo a adivinar la escena navideña." },
  { day: 18, title: "Adivina el villancico", description: "Escucha la canción y descubre qué villancico está sonando." },
  { day: 21, title: "Premios navideños GTD", description: "Celebramos al equipo en nuestros premios navideños GTD." },
  { day: 22, title: "Compartir un deseo para la gerencia en el próximo año", description: "Comparte un deseo para la gerencia en el próximo año." },
  { day: 23, title: "Santa Secreto GTD", description: "Compartimos la ilusión de Santa Secreto con el equipo GTD." },
];
