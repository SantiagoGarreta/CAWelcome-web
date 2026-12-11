import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import mayoresImage from "../../../../assets/Mayores.jpeg";

export const metadata: Metadata = {
  title: "Mayores · LDA 2027 | Club Atlético Welcome",
  description: "Welcome se prepara para disputar la LDA 2027 y buscar el regreso a Primera División.",
  alternates: { canonical: "/basquet/mayores" },
};

export default function MayoresPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate flex min-h-[720px] items-end overflow-hidden bg-[var(--welcome-black)] px-6 pb-20 pt-40 text-white lg:px-10 lg:pb-28">
          <Image src={mayoresImage} alt="Jugador del plantel mayor de Welcome durante un partido" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/75 to-black/35" />
          <div className="mx-auto w-full max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[.28em] text-[var(--welcome-red-light)]">Básquet · Mayores · LDA 2027</p>
            <h1 className="display mt-6 max-w-5xl text-[clamp(3.8rem,9vw,8rem)] font-extrabold leading-[.87] tracking-[-.09em]">LDA under<br /><span className="text-[var(--welcome-red-light)]">construction</span></h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/80">El torneo comienza en 2027. Mientras tanto, nos preparamos para competir en la segunda división y dar cada paso con un objetivo claro: volver a Primera.</p>
            <Link href="/#basquet" className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-4 text-sm font-bold transition-colors hover:bg-white hover:text-black"><ArrowLeft size={17} aria-hidden="true" /> Volver a Básquet</Link>
          </div>
        </section>
        <section className="bg-[var(--welcome-off-white)] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 border-l-2 border-[var(--welcome-red)] pl-6 sm:pl-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--welcome-red)]">Próxima temporada</p>
              <h2 className="display mt-5 max-w-3xl text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[.95] tracking-[-.07em]">Nos preparamos para volver.</h2>
              <p className="mt-6 max-w-xl leading-7 text-black/65">La W ya comenzó a prepararse para la LDA 2027. El regreso a Primera se construye desde ahora, juntos.</p>
            </div>
            <Link href="/historia" className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-bold underline decoration-[var(--welcome-red)] decoration-2 underline-offset-8">Conocé nuestra historia <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
