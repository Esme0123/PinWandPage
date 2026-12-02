import { motion, useTransform } from 'framer-motion';
import { Clock3, CloudSun, Layers3 } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import DrawerChest from '../illustrations/DrawerChest';
import TeamAvatar from '../illustrations/TeamAvatar';
import { PROBLEMS } from '../../data/content';

const ICONS = {
  clock: Clock3,
  weather: CloudSun,
  layers: Layers3,
};

function ProblemCard({ item, progress, range }) {
  const opacity = useTransform(progress, [range[0], range[1]], [0, 1]);
  const x = useTransform(progress, [range[0], range[1]], [34, 0]);
  const y = useTransform(progress, [range[0], range[1]], [18, 0]);
  const scale = useTransform(progress, [range[0], range[1]], [0.965, 1]);
  const glow = useTransform(progress, [range[0], range[1]], [0, 1]);
  const Icon = ICONS[item.icon];

  return (
    <motion.article
      className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/45 p-3 shadow-[0_18px_42px_-28px_rgba(81,48,82,0.5)] backdrop-blur-xl sm:p-4"
      style={{ opacity, x, y, scale }}
    >
      <motion.div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(183,208,204,0.28),transparent_58%)]" style={{ opacity: glow }} />
      <div className="relative flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-plum text-cream shadow-[0_7px_16px_-6px_rgba(81,48,82,0.5)] sm:h-10 sm:w-10">
          <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.6} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-plum/40">{item.label}</p>
            <span className="font-mono text-[9px] font-bold text-plum/25">{item.id}</span>
          </div>
          <h3 className="mt-1 font-display text-[17px] font-semibold leading-[1.05] text-plum sm:text-[20px]">{item.title}</h3>
          <p className="mt-1 text-[10px] leading-snug text-plum/65 sm:mt-1.5 sm:text-[11.5px]">{item.text}</p>
          <p className="mt-1 hidden text-[9.5px] leading-snug text-mauve-deep/65 md:block">{item.detail}</p>
        </div>
      </div>
      <div className="mt-2.5 h-px overflow-hidden bg-plum/10">
        <motion.div className="h-full origin-left bg-gradient-to-r from-mauve to-mint" style={{ scaleX: glow }} />
      </div>
    </motion.article>
  );
}

export default function StageProblem({ progress }) {
  return (
    <ScrollStage progress={progress} enter={[0.15, 0.172]} exit={[0.326, 0.355]}>
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <StageHeading
          index="02"
          eyebrow="Problemática"
          title="El clóset guarda prendas,"
          highlight="no contexto."
          subtitle="Tres cajones que revelan el costo invisible de decidir sin información."
        />

        <div className="mt-4 grid flex-1 items-center gap-4 sm:mt-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          <div className="relative flex items-center justify-center">
            <div className="relative hidden origin-center scale-[0.56] min-[420px]:block sm:scale-[0.78] lg:scale-100">
              <DrawerChest progress={progress} />
            </div>
            <div className="relative block min-[420px]:hidden">
              <div className="origin-center scale-[0.54]">
                <DrawerChest progress={progress} />
              </div>
            </div>

            <div className="absolute -right-1 -top-3 z-10 hidden w-[168px] rounded-2xl border border-white/70 bg-cream/70 p-2 shadow-card backdrop-blur-xl sm:block lg:-right-5 lg:-top-5">
              <div className="flex items-center gap-2">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-mint/45">
                  <TeamAvatar person="esmeralda" className="h-full w-full translate-y-1" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold leading-none text-plum">Esmeralda</p>
                  <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.14em] text-plum/45">Clima & S3</p>
                </div>
              </div>
              <p className="mt-1.5 text-[9px] italic leading-snug text-plum/55">“Si no lo veo, no existe... y el tiempo se va.”</p>
            </div>
          </div>

          <div className="grid gap-2 sm:gap-2.5">
            {PROBLEMS.map((item, index) => (
              <ProblemCard
                key={item.id}
                item={item}
                progress={progress}
                range={index === 0 ? [0.185, 0.215] : index === 1 ? [0.24, 0.27] : [0.29, 0.32]}
              />
            ))}
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
