import Link from "next/link";

export default function NotFound() {
  return (
    <main className="catalogue grid min-h-dvh place-items-center bg-[#fafafa] px-6">
      <div className="max-w-md text-center">
        <p className="mb-5 text-sm text-[#62656b]">BOLETINES GTD · 404</p>
        <h1 className="text-4xl leading-tight font-medium tracking-[-0.05em]">Esta edición aún no tiene una historia.</h1>
        <p className="mt-5 text-base leading-relaxed text-[#62656b]">El boletín que buscas no está disponible. Encuentra las ediciones publicadas en nuestro catálogo.</p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-[#202124] px-6 py-3.5 text-sm font-medium text-white no-underline">Volver a las ediciones</Link>
      </div>
    </main>
  );
}
