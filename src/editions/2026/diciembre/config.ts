export const decemberConfig = {
  year: 2026,
  month: 12,
  timeZone: "America/Bogota",
  christmas: "2026-12-25T00:00:00-05:00",
  slideDuration: 20_000,
  trigger: "navidad",
} as const;

export const decemberSlides = [
  { id: "diciembre-inicio", title: "Diciembre para compartir" },
  { id: "diciembre-noticias", title: "La ciudad se enciende" },
  { id: "diciembre-proyectos", title: "Cierre de Proyectos 2026" },
  { id: "diciembre-agenda", title: "Un diciembre lleno de planes" },
  { id: "diciembre-adviento", title: "Nuestro calendario de adviento" },
  { id: "diciembre-libros", title: "Historias para regalarte" },
  { id: "diciembre-musica", title: "La banda sonora · Cara A" },
  { id: "diciembre-musica-b", title: "La banda sonora · Cara B" },
  { id: "diciembre-lugares", title: "Nos vemos en Medellín" },
  { id: "diciembre-lugares-b", title: "Una excusa para encontrarnos" },
  { id: "diciembre-peliculas", title: "Una pausa de película" },
  { id: "diciembre-cumpleanos", title: "Los cumpleaños de diciembre" },
  { id: "diciembre-memes", title: "Una pausa para reír" },
  { id: "diciembre-cierre", title: "Lo mejor del año fue compartirlo" },
] as const;
