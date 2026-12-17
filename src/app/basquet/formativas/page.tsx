import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Horarios de formativas | Club Atlético Welcome",
  description: "Horarios de los planteles A, rojos, femeninos, mixtos y sociales de Welcome.",
  alternates: { canonical: "/basquet/formativas" },
};

const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"] as const;

type ScheduleRow = {
  place: "Sala" | "Cancha";
  time: string;
  activities: [string?, string?, string?, string?, string?];
};

const schedules: { title: string; description: string; rows: ScheduleRow[] }[] = [
  {
    title: "Planteles Principales",
    description: "",
    rows: [
      { place: "Sala", time: "13:00", activities: [, "U20", "U20 / U18 A", "U20 / U18 A", "U20 / U18 A"] },
      { place: "Sala", time: "14:00", activities: [, , , , "U16"] },
      { place: "Sala", time: "15:00", activities: [, "U16", "U16", "U16", "U14 A"] },
      { place: "Sala", time: "16:00", activities: ["U14 A", , "U14 A"] },
      { place: "Cancha", time: "14:00", activities: [, "U20", "U20 / U18 A", "U20 / U18 A", "U20 / U18 A"] },
      { place: "Cancha", time: "15:00", activities: [, , , , "U16 vs. U18 rojo"] },
      { place: "Cancha", time: "16:00", activities: [, "U16", "U16", "U16", "U14 A"] },
      { place: "Cancha", time: "17:00", activities: ["U14 A", , "U14 A"] },
      { place: "Cancha", time: "18:00", activities: [, "U18 A"] },
    ],
  },
  {
    title: "Planteles rojos",
    description: "",
    rows: [
      { place: "Sala", time: "14:00", activities: [, "U18 rojo", "U18 rojo", "U18 rojo"] },
      { place: "Sala", time: "16:00", activities: ["U14 rojo", "U14 rojo", , "U14 rojo"] },
      { place: "Cancha", time: "15:00", activities: [, "U18 rojo", "U18 rojo", "U18 rojo", "U16 vs. U18 rojo"] },
      { place: "Cancha", time: "17:00", activities: ["U14 rojo", "U14 rojo", , "U14 rojo"] },
    ],
  },
  {
    title: "Femenino, mixtos y sociales",
    description: "",
    rows: [
      { place: "Sala", time: "15:00", activities: ["U16 femenino"] },
      { place: "Sala", time: "16:00", activities: [, , , , "U16 femenino"] },
      { place: "Sala", time: "17:00", activities: [, , , "U16 femenino"] },
      { place: "Cancha", time: "13:00", activities: ["Academia"] },
      { place: "Cancha", time: "14:00", activities: ["Academia"] },
      { place: "Cancha", time: "15:00", activities: ["Academia"] },
      { place: "Cancha", time: "16:00", activities: ["U16 femenino"] },
      { place: "Cancha", time: "17:00", activities: [, , , , "U14 y U16 femenino"] },
      { place: "Cancha", time: "18:00", activities: ["U9 y U11 mixto", , "U9 y U11 mixto", "U14 y U16 femenino", "U9 y U11 mixto"] },
      { place: "Cancha", time: "19:00", activities: ["U12 mixto", "Grupos sociales masc. / fem.", "U12 mixto", "Grupos sociales masc. / fem.", "U12 mixto"] },
    ],
  },
];

export default function FormativasPage() {
  return (
    <>
      <Header />
      <main className="bg-[var(--welcome-off-white)] px-6 pb-24 pt-40 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--welcome-red)]">Básquet · Formativas</p>
          <h1 className="display mt-5 text-[clamp(3.5rem,7vw,6rem)] font-bold leading-[.9] tracking-[-.08em]">Horarios de formativas.</h1>
          <p className="mt-7 max-w-2xl leading-7 text-black/65">Consultá los días, horarios y espacios de cada plantel.</p>
          <div className="mt-14 space-y-16">
            {schedules.map((schedule, index) => (
              <section key={schedule.title} aria-labelledby={`schedule-${index}`}>
                <h2 id={`schedule-${index}`} className="display text-3xl font-bold tracking-[-.06em] sm:text-4xl">{schedule.title}</h2>
                <p className="mt-3 text-sm leading-6 text-black/60">{schedule.description}</p>
                <div className="mt-6 overflow-x-auto rounded-lg border border-black/10 bg-white">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <thead className="bg-[var(--welcome-black)] text-white">
                      <tr><th scope="col" className="px-4 py-4">Espacio</th><th scope="col" className="px-4 py-4">Hora</th>{days.map((day) => <th key={day} scope="col" className="px-4 py-4">{day}</th>)}</tr>
                    </thead>
                    <tbody>
                      {schedule.rows.map((row) => (
                        <tr key={`${row.place}-${row.time}`} className={`border-t border-black/10 ${row.place === "Sala" ? "bg-amber-50" : "bg-red-50"}`}>
                          <th scope="row" className="px-4 py-3 font-semibold text-[var(--welcome-red)]">{row.place}</th>
                          <td className="whitespace-nowrap px-4 py-3 font-medium">{row.time}</td>
                          {days.map((day, index) => <td key={day} className="px-4 py-3 text-black/70">{row.activities[index] ?? <span className="text-black/25">—</span>}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <Link href="/#basquet" className="inline-flex rounded-full bg-[var(--welcome-red)] px-6 py-4 text-sm font-bold text-white">Volver a Básquet</Link>
            <a href="https://wa.me/59892934924" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-[var(--welcome-red)] px-6 py-4 text-sm font-bold text-[var(--welcome-red-dark)] transition-colors hover:bg-[var(--welcome-red)] hover:text-white">Contactanos</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
