import { motion, useTransform } from 'framer-motion';
import { Quote } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import Garment from '../illustrations/Garment';
import TeamAvatar from '../illustrations/TeamAvatar';
import { SOLUTIONS } from '../../data/content';

function SolutionCard({ item, progress, range, index }) {
  const reveal = useTransform(progress, [range[0], range[1]], [0, 1]);
  const y = useTransform(progress, [range[0], range[1]], [28, 0]);
  const scale = useTransform(progress, [range[0], range[1]], [0.96, 1]);
  const glow = useTransform(progress, [range[0], range[1]], [0, 1]);
  const garmentFilter = useTransform(
    progress,
    [range[0], range[1]],
    ['drop-shadow(0 8px 8px rgba(81,48,82,0.08))', 'drop-shadow(0 0 18px rgba(183,208,204,0.95))'],
  );

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white/60 bg-white/38 p-2.5 shadow-[0_20px_46px_-30px_rgba(81,48,82,0.5)] backdrop-blur-lg sm:rounded-[24px] sm:p-3.5"
      style={{ opacity: reveal, y, scale }}
    >
      <motion.div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/45 blur-3xl" style={{ opacity: glow }} />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[8px] font-bold tracking-widest text-plum/30">LOOK 0{index + 1}</span>
        <span className="rounded-full border border-plum/15 bg-cream/55 px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.16em] text-plum/55">
          {item.eyebrow}
        </span>
      </div>

      <motion.div className="relative mx-auto h-24 w-full max-w-[130px] sm:h-32 sm:max-w-[145px] lg:h-36" style={{ filter: garmentFilter }}>
        <Garment type={item.garment} className="h-full w-full" />
      </motion.div>

      <div className="relative mt-1 flex-1 border-t border-plum/10 pt-2">
        <h3 className="font-display text-[15px] font-semibold leading-[1.02] text-plum sm:text-[19px]">{item.title}</h3>
        <p className="mt-1.5 text-[9.5px] leading-snug text-plum/60 sm:text-[11px]">{item.text}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <span key={tag} className="tech-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function StageSolution({ progress }) {
  return (
    <ScrollStage progress={progress} enter={[0.355, 0.377]} exit={[0.528, 0.556]}>
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <div className="pointer-events-none absolute left-1/2 top-[39%] h-[42vw] w-[78vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,248,232,0.85),rgba(183,208,204,0.15)_52%,transparent_72%)] blur-2xl" />

        <div className="relative flex items-start justify-between gap-6">
          <StageHeading
            index="03"
            eyebrow="Solución"
            title="Cuatro prendas,"
            highlight="un clóset que piensa."
            subtitle="Del inventario digital al Try-On: cada capa resuelve una parte del armario."
          />

          <div className="hidden w-[210px] shrink-0 items-start gap-3 xl:flex">
            <div className="mt-1 h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/70 bg-mauve/25">
              <TeamAvatar person="pablito" className="h-full w-full translate-y-1" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-white/70 bg-cream/60 px-3 py-2 shadow-card backdrop-blur-lg">
              <div className="flex items-center gap-1 text-plum/35">
                <Quote className="h-2.5 w-2.5" />
                <p className="text-[7px] font-bold uppercase tracking-[0.18em]">Pablito</p>
              </div>
              <p className="mt-1 text-[9px] italic leading-snug text-plum/60">“Cada prenda tiene su hook. Cada feature, su deploy.”</p>
            </div>
          </div>
        </div>

        <div className="relative mt-4 flex-1 sm:mt-6">
          <div className="absolute left-0 right-0 top-3 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent">
            <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_16px_rgba(199,161,90,0.8)]" />
          </div>
          <div className="relative grid h-full grid-cols-2 gap-2.5 pt-5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
            {SOLUTIONS.map((item, index) => (
              <SolutionCard
                key={item.id}
                item={item}
                index={index}
                progress={progress}
                range={[
                  [0.38, 0.41],
                  [0.415, 0.445],
                  [0.45, 0.48],
                  [0.485, 0.515],
                ][index]}
              />
            ))}
          </div>
        </div>

        <div className="relative mt-3 flex items-center justify-center gap-2 text-plum/40">
          <span className="h-px w-10 bg-plum/15" />
          <p className="text-[7px] font-semibold uppercase tracking-[0.24em]">Cada hanger revela una capa de PinWand</p>
          <span className="h-px w-10 bg-plum/15" />
        </div>
      </div>
    </ScrollStage>
  );
}
