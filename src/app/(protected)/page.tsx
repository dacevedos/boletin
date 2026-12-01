import Link from "next/link";
import { EditionCard } from "@/components/catalogue/edition-card";
import { SeasonalSnow } from "@/components/catalogue/seasonal-snow";
import { getPublishedEditions } from "@/content/editions";
import { requireSession } from "@/lib/session";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { VelezMark } from "@/components/brand/velez-mark";

export default async function HomePage() {
  await requireSession("/");
  const editions = getPublishedEditions();
  const years = [...new Set(editions.map((edition) => edition.year))];

  return (
    <div className="catalogue relative isolate flex min-h-dvh flex-col bg-[#fafafa]">
      <div className="catalogue-background" aria-hidden="true">
        <span className="catalogue-glow catalogue-glow-one" />
        <span className="catalogue-glow catalogue-glow-two" />
        <span className="catalogue-glow catalogue-glow-three" />
        <SeasonalSnow />
      </div>
      <a href="#ediciones" className="fixed top-4 left-4 z-50 -translate-y-24 rounded-lg bg-[#202124] px-4 py-3 text-white focus:translate-y-0">Ir a las ediciones</a>
      <header className="border-b border-[#2021240a] bg-white/45 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-5 px-6 sm:px-10">
          <Link href="/" aria-label="Boletines Vélez, inicio" className="flex items-center gap-3.5 no-underline">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-[11px] bg-[#202124] text-white"><VelezMark /></span>
            <span className="text-base font-medium tracking-[-0.025em] text-[#202124]">Boletín</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="#ediciones" className="text-sm text-[#62656b] no-underline transition-colors hover:text-[#202124]">Ediciones</a>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="catalogue-enter mx-auto w-full max-w-6xl flex-1 px-6 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-20">
        <h1 id="catalogue-title" className="mb-10 text-[clamp(1.5rem,3vw,2rem)] leading-snug font-normal tracking-[-0.04em] text-[#62656b]">Un mes, una nueva mirada.</h1>

        <section id="ediciones" aria-labelledby="editions-title" className="scroll-mt-8">
          <h2 id="editions-title" className="sr-only">Ediciones publicadas</h2>
          {years.map((year) => (
            <div key={year} className="mb-12 last:mb-0">
              <h3 className="mb-5 flex items-center gap-3 text-sm font-normal text-[#62656b]"><span className="h-px w-6 bg-[#bfc5cf]" aria-hidden="true" />{year}</h3>
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                {editions.filter((edition) => edition.year === year).map((edition) => (
                  <EditionCard key={edition.id} edition={edition} latest={edition.id === editions[0]?.id} />
                ))}
              </div>
            </div>
          ))}
          {editions.length === 0 && <p className="rounded-2xl border border-[#e5e6e8] bg-white/70 p-8 text-[#62656b]">Próximamente, una nueva edición.</p>}
        </section>
      </main>

      <footer className="border-t border-[#2021240a]">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-[#62656b] sm:px-10">
          <p>Transformación Digital</p>
        </div>
      </footer>
    </div>
  );
}
