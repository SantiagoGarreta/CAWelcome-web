"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Figure = { name: string; detail: string; image: StaticImageData };

const spots = [
  { index: 4, role: "Base", x: 50, y: 28 },
  { index: 1, role: "Escolta", x: 18, y: 43 },
  { index: 2, role: "Ala-pívot", x: 38, y: 62 },
  { index: 0, role: "Alero", x: 82, y: 43 },
  { index: 3, role: "Pívot", x: 61, y: 76 },
] as const;

export function LegendLineup({ figures }: { figures: Figure[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? selected;
  const reduceMotion = useReducedMotion();
  const activeSpot = spots.find((spot) => spot.index === active);

  return (
    <div className="mt-14 overflow-hidden rounded-[1.75rem] border border-[#b7945f]/40 bg-[#151514] text-white shadow-[0_35px_90px_rgba(25,18,14,.2)] lg:grid lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,.8fr)]">
      <div className="relative isolate min-h-[570px] overflow-hidden bg-[#201c1a] sm:min-h-[680px] lg:min-h-[720px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,#73413a_0%,#492b29_42%,#201c1a_100%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(90deg,transparent_0px,transparent_48px,#dba973_49px,transparent_50px)]" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 720" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <rect x="24" y="24" width="752" height="672" rx="8" stroke="#e2bc85" strokeOpacity=".65" strokeWidth="2" />
          <path d="M24 32H776 M215 24a185 185 0 0 0 370 0" stroke="#e2bc85" strokeOpacity=".4" strokeWidth="2" />
          <path d="M80 696A320 440 0 0 1 720 696" stroke="#e2bc85" strokeOpacity=".85" strokeWidth="3" />
          <path d="M280 696V518h240v178 M280 518a120 120 0 0 1 240 0" stroke="#e2bc85" strokeOpacity=".65" strokeWidth="2" />
          <circle cx="400" cy="647" r="29" stroke="#e2bc85" strokeOpacity=".7" strokeWidth="2" />
          <path d="M365 677h70" stroke="#e2bc85" strokeOpacity=".7" strokeWidth="3" />
          <path d="M24 696h752" stroke="#e2bc85" strokeOpacity=".65" strokeWidth="2" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40" />
        <div className="absolute left-6 top-6 z-10 sm:left-9 sm:top-9">
          <p className="text-[10px] font-bold uppercase tracking-[.32em] text-[#e9c78c]">Quinteto histórico</p>
          <p className="display mt-2 text-2xl font-bold tracking-[-.05em] sm:text-3xl">La W en cancha<span className="text-[#d9af71]">.</span></p>
        </div>
        {spots.map((spot, number) => {
          const figure = figures[spot.index];
          const isActive = active === spot.index;
          return (
            <button
              key={figure.name}
              type="button"
              aria-label={`${spot.role}: ${figure.name}. Ver historia`}
              aria-pressed={selected === spot.index}
              onMouseEnter={() => setHovered(spot.index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(spot.index)}
              onBlur={() => setHovered(null)}
              onClick={() => setSelected(selected === spot.index ? null : spot.index)}
              className={`group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center outline-none transition-transform duration-300 hover:scale-110 focus-visible:scale-110 ${isActive ? "scale-110" : ""}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <span className={`relative block size-[76px] overflow-hidden rounded-full border-[3px] shadow-[0_12px_35px_rgba(0,0,0,.5)] transition-colors sm:size-[105px] ${isActive ? "border-[#ffe1a4] ring-4 ring-[#d8a95e]/35" : "border-[#d7a766] group-hover:border-[#ffe1a4] group-focus-visible:border-[#ffe1a4]"}`}>
                <Image src={figure.image} alt="" fill sizes="(max-width: 639px) 76px, 105px" className="object-cover object-top" />
              </span>
              <span className="mt-2 rounded-full border border-[#d9b57c]/45 bg-[#171312]/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[.16em] text-[#f4d7a2] shadow-lg sm:text-[11px]">{spot.role} · 0{number + 1}</span>
              <span className="mt-1 max-w-[100px] text-[11px] font-bold leading-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,.9)] sm:max-w-[160px] sm:text-sm">{figure.name}</span>
            </button>
          );
        })}
        <p className="absolute bottom-5 left-0 right-0 text-center text-[10px] font-semibold uppercase tracking-[.18em] text-white/55">Tocá un jugador para conocer</p>
      </div>
      <div aria-live="polite" className="flex min-h-[260px] flex-col border-t border-[#b7945f]/30 bg-[radial-gradient(circle_at_top_right,#382b25,#171716_65%)] p-7 sm:p-10 lg:min-h-0 lg:border-l lg:border-t-0">
        <span className="text-[10px] font-bold uppercase tracking-[.3em] text-[#d4ac72]">El plantel · Welcome</span>
        <AnimatePresence mode="wait">
          {active === null ? (
            <motion.div key="intro" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} className="flex flex-1 flex-col justify-center">
              <span className="display text-7xl font-bold leading-none text-[#d5ac70]/30">05</span>
              <h3 className="display mt-5 text-3xl font-bold leading-tight tracking-[-.05em]">Cinco nombres.<br />Una misma camiseta.</h3>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">Pasá el cursor, seleccioná o tocá cada jugador para descubrir su historia en Welcome.</p>
            </motion.div>
          ) : (
            <motion.div key={active} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .22 }} className="flex flex-1 flex-col justify-center">
              <span className="display text-7xl font-bold leading-none text-[#d5ac70]/30">0{spots.indexOf(activeSpot!) + 1}</span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[.25em] text-[#e7bd7e]">{activeSpot?.role}</p>
              <h3 className="display mt-3 text-4xl font-bold leading-[.95] tracking-[-.06em]">{figures[active].name}</h3>
              <div className="my-6 h-px w-16 bg-[#d5ac70]" />
              <p className="max-w-md text-sm leading-7 text-white/70">{figures[active].detail}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
