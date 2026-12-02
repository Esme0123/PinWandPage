import { motion, useTransform } from 'framer-motion';
import { BadgeDollarSign, ShieldCheck } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import JewelryBox from '../illustrations/JewelryBox';
import JewelIcon from '../illustrations/JewelIcon';
import { COSTS } from '../../data/content';

const RANGES = [
  [0.775, 0.8],
  [0.805, 0.83],
  [0.835, 0.86],
  [0.865, 0.89],
];

function CostCard({ item, progress, range }) {
  const reveal = useTransform(progress, [range[0], range[1]], [0, 1]);
  const y = useTransform(progress, [range[0], range[1]], [22, 0]);
  const scale = useTransform(progress, [range[0], range[1]], [0.96, 1]);
  const glow = useTransform(progress, [range[0], range[1]], [0, 1]);

  return (
    <motion.article
      className={`relative overflow-hidden rounded-2xl border p-2.5 shadow-[0_18px_42px_-30px_rgba(81,48,82,0.55)] backdrop-blur-xl sm:rounded-[22px] sm:p-3.5 ${
        item.total ? 'border-plum/50 bg-plum-deep text-cream-soft' : 'border-white/60 bg-white/42 text-plum'
      }`}
      style={{ opacity: reveal, y, scale }}
    >
      <motion.div
        className={`pointer-events-none absolute inset-0 ${item.total ? 'bg-[linear-gradient(130deg,rgba(183,208,204,0.24),transparent_60%)]' : 'bg-[linear-gradient(130deg,rgba(183,208,204,0.22),transparent_55%)]'}`}
        style={{ opacity: glow }}
      />
      <div className="relative flex items-start justify-between gap-2">
        <div>
          <p className={`text-[7px] font-bold uppercase tracking-[0.2em] ${item.total ? 'text-mint/60' : 'text-plum/40'}`}>
            {item.label}
          </p>
          <h3 className={`mt-1 font-display text-[16px] font-semibold leading-none sm:text-[19px] ${item.total ? 'text-cream-soft' : 'text-plum'}`}>
            {item.title}
          </h3>
        </div>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${item.total ? 'border-mint/20 bg-mint/10' : 'border-plum/12 bg-cream/45'}`}>
          <JewelIcon type={item.jewel} className="h-7 w-7 sm:h-8 sm:w-8" />
        </div>
      </div>

      <div className="relative mt-2 flex items-end justify-between gap-2">
        <p className={`text-[8px] font-semibold uppercase tracking-[0.08em] ${item.total ? 'text-mint/55' : 'text-plum/45'}`}>
          {item.spec}
        </p>
        <div className="text-right">
          <span className={`font-display text-[22px] font-semibold leading-none sm:text-[27px] ${item.total ? 'text-mint' : 'text-plum'}`}>
            {item.price}
          </span>
          <span className={`ml-1 text-[7px] font-bold uppercase tracking-[0.12em] ${item.total ? 'text-cream/35' : 'text-plum/35'}`}>
            /mes
          </span>
        </div>
      </div>

      <p className={`relative mt-1.5 text-[8.5px] leading-snug sm:text-[9.5px] ${item.total ? 'text-cream/55' : 'text-plum/55'}`}>
        {item.detail}
      </p>
    </motion.article>
  );
}

export default function StageCosts({ progress }) {
  return (
    <ScrollStage progress={progress} enter={[0.755, 0.777]} exit={[0.89, 0.915]}>
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <div className="flex items-start justify-between gap-6">
          <StageHeading
            index="05"
            eyebrow="Estimación de costos AWS"
            title="Un presupuesto que brilla,"
            highlight="sin excederse."
            subtitle="Cada joya guarda un servicio, un precio mensual y una alerta de AWS Budgets."
          />
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-plum/15 bg-cream/55 px-3 py-2 text-plum/55 shadow-card backdrop-blur-lg sm:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-plum/60" />
            <span className="text-[8px] font-bold uppercase tracking-[0.16em]">Budget alert · 80%</span>
          </div>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-rows-[0.8fr_1.2fr] gap-3 sm:mt-5 lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-10">
          <div className="relative flex min-h-0 items-center justify-center">
            <div className="absolute h-[70%] w-[70%] rounded-full bg-mauve/20 blur-3xl" />
            <div className="relative h-full max-h-[48vh] w-full max-w-[470px]">
              <JewelryBox progress={progress} />
            </div>
            <div className="absolute -right-1 top-1 hidden rotate-3 items-center gap-2 rounded-2xl border border-white/60 bg-cream/65 px-3 py-2 shadow-card backdrop-blur-xl sm:flex lg:-right-3">
              <BadgeDollarSign className="h-4 w-4 text-plum/60" />
              <div>
                <p className="font-display text-[13px] font-semibold leading-none text-plum">~$22.10</p>
                <p className="mt-0.5 text-[6.5px] font-bold uppercase tracking-[0.16em] text-plum/40">Total mensual</p>
              </div>
            </div>
          </div>

          <div className="grid min-h-0 grid-cols-2 gap-2 sm:gap-2.5">
            {COSTS.map((item, index) => (
              <CostCard key={item.id} item={item} progress={progress} range={RANGES[index]} />
            ))}
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
