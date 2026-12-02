import { motion, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import WardrobeDoors from '../illustrations/WardrobeDoors';
import TeamAvatar from '../illustrations/TeamAvatar';
import { TEAM } from '../../data/content';

export default function StageTitle({ progress }) {
  const titleOpacity = useTransform(progress, [0.045, 0.098], [1, 0]);
  const titleY = useTransform(progress, [0, 0.1], [0, -54]);
  const titleScale = useTransform(progress, [0, 0.1], [1, 0.96]);
  const hintOpacity = useTransform(progress, [0.015, 0.045], [1, 0]);
  const teamOpacity = useTransform(progress, [0.092, 0.125, 0.16, 0.185], [0, 1, 1, 0]);
  const teamY = useTransform(progress, [0.092, 0.185], [30, -26]);
  const teamScale = useTransform(progress, [0.092, 0.15], [0.96, 1]);
  const glowOpacity = useTransform(progress, [0.02, 0.12], [0, 0.8]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <motion.div
        className="absolute left-1/2 top-1/2 h-[70vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,248,232,0.95),rgba(183,208,204,0.22)_42%,transparent_70%)] blur-2xl"
        style={{ opacity: glowOpacity }}
      />

      <WardrobeDoors progress={progress} />

      <motion.div
        className="absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
        style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-plum/30 sm:w-16" />
          <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.32em] text-plum/55">
            <Sparkles className="h-3 w-3 text-gold" />
            Cloud Computing · Proyecto Final
          </p>
          <span className="h-px w-10 bg-plum/30 sm:w-16" />
        </div>

        <div className="relative mt-7">
          <div className="absolute left-1/2 top-1/2 h-[78%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />
          <div className="absolute left-1/2 top-1/2 h-[98%] w-[126%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-plum/10" />
          <h1 className="relative font-display text-[clamp(4.4rem,12vw,10rem)] font-medium leading-[0.82] tracking-[-0.065em] text-plum">
            PinWand
          </h1>
          <div className="relative -mt-1 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/45 sm:w-16" />
            <p className="font-display text-[clamp(1.05rem,2.2vw,2rem)] italic tracking-[-0.01em] text-plum/75">
              Outfit Planner
            </p>
            <span className="h-px w-10 bg-gold/45 sm:w-16" />
          </div>
        </div>

        <p className="mt-7 max-w-xl text-balance text-[11px] font-medium uppercase leading-relaxed tracking-[0.17em] text-plum/50 sm:text-[12px]">
          Proyecto Final: Cloud Computing
          <span className="mx-2 text-mauve">—</span>
          Gestión Inteligente de Closet en la Nube
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {['AWS', 'Docker', 'PostgreSQL', 'Kubernetes'].map((tech) => (
            <span key={tech} className="rounded-full border border-plum/15 bg-cream/50 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em] text-plum/55 backdrop-blur-sm">
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-8 z-40 flex flex-col items-center gap-2 text-plum/50"
        style={{ opacity: hintOpacity }}
      >
        <p className="text-[8px] font-semibold uppercase tracking-[0.32em]">Desliza para abrir el armario</p>
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-plum/30">
          <ArrowDown className="mt-1.5 h-3 w-3 animate-bounce" />
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 pb-14 pt-24 sm:px-8"
        style={{ opacity: teamOpacity, y: teamY, scale: teamScale }}
      >
        <div className="text-center">
          <p className="eyebrow text-plum/45">El equipo detrás del armario</p>
          <h2 className="mt-2 font-display text-[clamp(1.5rem,3vw,2.7rem)] leading-none text-plum">
            Tres mentes, <em className="text-mauve">un clóset inteligente.</em>
          </h2>
        </div>

        <div className="mt-5 grid w-full max-w-4xl grid-cols-3 gap-2.5 sm:mt-7 sm:gap-5">
          {TEAM.map((person, index) => (
            <div
              key={person.id}
              className="glass-card relative overflow-hidden rounded-2xl px-2 py-3 text-center sm:rounded-[24px] sm:px-4 sm:py-4"
              style={{
                background: `linear-gradient(160deg, rgba(255,255,255,0.62), ${person.accent}40)`,
              }}
            >
              <div
                className="absolute left-1/2 top-7 h-20 w-20 -translate-x-1/2 rounded-full blur-2xl sm:h-28 sm:w-28"
                style={{ background: person.accent }}
              />
              <div className="relative mx-auto h-24 w-full max-w-[130px] sm:h-36 sm:max-w-[180px]">
                <TeamAvatar person={person.id} className="h-full w-full drop-shadow-[0_16px_16px_rgba(81,48,82,0.18)]" />
              </div>
              <div className="relative">
                <p className="font-display text-base font-semibold leading-none text-plum sm:text-xl">{person.name}</p>
                <span className="mt-2 inline-flex rounded-full bg-cream/70 px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.16em] text-plum/60 sm:px-2.5 sm:text-[8px]">
                  {person.tag}
                </span>
                <p className="mt-2 hidden text-[10px] leading-snug text-plum/60 sm:block">{person.role}</p>
                <p className="mt-1 text-[8px] leading-snug text-plum/55 sm:hidden">{person.role}</p>
              </div>
              <span className="absolute right-2 top-2 font-mono text-[8px] font-bold text-plum/25 sm:right-3 sm:top-3">0{index + 1}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
