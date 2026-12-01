import type { ComponentType } from "react";

export type EditionRenderProps = { datePreview?: string | null };

/** Cada edición puede tener componentes, estilos y recursos completamente propios. */
export const editionLoaders: Record<
  string,
  () => Promise<{ default: ComponentType<EditionRenderProps> }>
> = {
  "2026-diciembre": () => import("./2026/diciembre/december-edition"),
  "2026-noviembre": () => import("./2026/noviembre/november-edition"),
};
