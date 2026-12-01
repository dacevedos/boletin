type ProjectStatus = "completed" | "pending";
interface ClosingProject {
  id: string;
  name: string;
  detail?: string;
  status: ProjectStatus;
}

/** Estado reportado por el equipo para el cierre de 2026. */
export const closingProjectGroups: readonly {
  id: string;
  name: string;
  projects: readonly ClosingProject[];
}[] = [
  {
    id: "general", name: "Gerencia General",
    projects: [{ id: "solar", name: "Solar", detail: "Paneles Solares Amagá", status: "completed" }],
  },
  {
    id: "marketing", name: "Gerencia de Mercadeo",
    projects: [
      { id: "fotografia", name: "Fotografía Fase 1", detail: "Mejoramiento de la fotografía Flagship Digital", status: "completed" },
      { id: "web-usa", name: "Flagship Digital", detail: "Rediseño Página Web USA", status: "completed" },
      { id: "web-colombia", name: "Flagship Digital", detail: "Rediseño Página Web Colombia", status: "pending" },
      { id: "web-panama", name: "Flagship Digital", detail: "Rediseño y automatizaciones Página Web Panamá", status: "pending" },
      { id: "multivende", name: "Multivende", status: "completed" },
      { id: "data-cloud", name: "Data Cloud Salesforce", status: "completed" },
      { id: "3pl-usa", name: "3PL USA", status: "pending" },
    ],
  },
  {
    id: "finance", name: "Gerencia Administrativa y Financiera",
    projects: [{ id: "data-credito", name: "Contingencia Data Credito", status: "completed" }],
  },
  {
    id: "digital", name: "Gerencia Transformación Digital",
    projects: [
      { id: "sgsi", name: "Sistema de Gestión de Seguridad de la Información", detail: "Fase 2", status: "pending" },
      { id: "snowflake", name: "Snowflake", status: "pending" },
    ],
  },
];
