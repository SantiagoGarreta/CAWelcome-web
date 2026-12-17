import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Femenino social | Club Atlético Welcome",
  description: "Horarios del básquet femenino social de Welcome.",
  alternates: { canonical: "/basquet/femenino" },
};

const schedule = [
  { day: "Martes", time: "19:00", place: "Cancha" },
  { day: "Jueves", time: "19:00", place: "Cancha" },
];

export default function FemeninoSocialPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--welcome-off-white)] px-6 pb-24 pt-40 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--welcome-red)]">Básquet</p>
          <h1 className="display mt-5 text-[clamp(3.5rem,7vw,6rem)] font-bold leading-[.9] tracking-[-.08em]">Femenino social.</h1>
          <h2 className="display mt-14 text-3xl font-bold tracking-[-.06em]">Horarios</h2>
          <div className="mt-6 overflow-hidden rounded-lg border border-black/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--welcome-black)] text-white">
                <tr><th scope="col" className="px-5 py-4">Día</th><th scope="col" className="px-5 py-4">Hora</th><th scope="col" className="px-5 py-4">Espacio</th></tr>
              </thead>
              <tbody>
                {schedule.map((entry) => (
                  <tr key={entry.day} className="border-t border-black/10 bg-red-50">
                    <th scope="row" className="px-5 py-4 font-semibold">{entry.day}</th>
                    <td className="px-5 py-4">{entry.time}</td>
                    <td className="px-5 py-4">{entry.place}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link href="/#basquet" className="inline-flex rounded-full bg-[var(--welcome-red)] px-6 py-4 text-sm font-bold text-white">Volver a Básquet</Link>
            <a href="https://wa.me/59892934924" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-[var(--welcome-red)] px-6 py-4 text-sm font-bold text-[var(--welcome-red-dark)] transition-colors hover:bg-[var(--welcome-red)] hover:text-white">Contactanos</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
