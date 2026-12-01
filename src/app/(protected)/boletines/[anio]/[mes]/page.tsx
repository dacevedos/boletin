import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getEdition, getPublishedEditions } from "@/content/editions";
import { editionLoaders } from "@/editions";
import { requireSession } from "@/lib/session";
import { getDatePreview } from "@/lib/calendar";

type Props = { params: Promise<{ anio: string; mes: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedEditions().map((edition) => ({
    anio: String(edition.year),
    mes: edition.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { anio, mes } = await params;
  await requireSession(`/boletines/${anio}/${mes}`);
  const edition = getEdition(anio, mes);
  if (!edition) return { title: "Edición no encontrada" };
  return {
    title: `${edition.monthName} ${edition.year}`,
    description: edition.description,
    openGraph: {
      title: edition.title,
      description: edition.description,
      locale: "es_CO",
      type: "article",
    },
  };
}

export async function generateViewport({ params }: Props): Promise<Viewport> {
  const { anio, mes } = await params;
  return { themeColor: getEdition(anio, mes)?.themeColor ?? "#fafafa" };
}

export default async function EditionPage({ params, searchParams }: Props) {
  const { anio, mes } = await params;
  await requireSession(`/boletines/${anio}/${mes}`);
  const edition = getEdition(anio, mes);
  if (!edition) notFound();
  const loadEdition = editionLoaders[edition.id];
  if (!loadEdition) notFound();
  const { default: EditionContent } = await loadEdition();
  const requestedDate = process.env.NODE_ENV === "development" && edition.id === "2026-diciembre" ? (await searchParams).fecha : null;
  const datePreview = getDatePreview(typeof requestedDate === "string" ? requestedDate : null, edition.year, edition.month);
  return <EditionContent datePreview={datePreview} />;
}
