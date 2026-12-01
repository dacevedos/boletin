export interface Edition {
  id: string;
  year: number;
  month: number;
  slug: string;
  monthName: string;
  title: string;
  description: string;
  cover: string;
  coverAlt: string;
  sectionCount: number;
  themeColor?: string;
  published: boolean;
}

/** Una edición aparece en el catálogo y obtiene una ruta al publicarla aquí. */
export const editions: readonly Edition[] = [
  {
    id: "2026-diciembre",
    year: 2026,
    month: 12,
    slug: "diciembre",
    monthName: "Diciembre",
    title: "Diciembre para compartir",
    description: "Luces, historias y planes para encontrarnos. Una edición navideña con recomendaciones del equipo y la agenda de Medellín.",
    cover: "/assets/2026/12-diciembre/portada.svg",
    coverAlt: "Árbol de Navidad ilustrado con adornos dorados, regalos y nieve: Diciembre para compartir.",
    sectionCount: 13,
    themeColor: "#113e32",
    published: true,
  },
  {
    id: "2026-noviembre",
    year: 2026,
    month: 11,
    slug: "noviembre",
    monthName: "Noviembre",
    title: "Noviembre tiene algo que contarnos",
    description:
      "Ideas que encienden el mes, nuevas caras y una misión para empezar a preparar la Navidad.",
    cover: "/assets/2026/11-noviembre/Portada.png",
    coverAlt:
      "Portada de noviembre de 2026: personas compartiendo ideas e innovación en tonos violeta y lima.",
    sectionCount: 16,
    themeColor: "#f8f6f1",
    published: true,
  },
];

export function getPublishedEditions(source: readonly Edition[] = editions) {
  return source
    .filter((edition) => edition.published)
    .sort((a, b) => b.year - a.year || b.month - a.month);
}

export function getEdition(year: string, month: string) {
  return getPublishedEditions().find(
    (edition) => String(edition.year) === year && edition.slug === month,
  );
}

export function getEditionHref(edition: Pick<Edition, "year" | "slug">) {
  return `/boletines/${edition.year}/${edition.slug}`;
}
