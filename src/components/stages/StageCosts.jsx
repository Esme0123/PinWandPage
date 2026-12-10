import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { BadgeDollarSign, ShieldCheck, Table2 } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import DetailModal from '../ui/DetailModal';
import JewelryBox from '../illustrations/JewelryBox';
import JewelIcon from '../illustrations/JewelIcon';
import { COST_FREE_NOTES, COST_SCENARIOS, COST_SERVICES, COST_TOTALS, costsForScenario } from '../../data/content';

const RANGES = [
  [0.817, 0.838],
  [0.841, 0.86],
  [0.864, 0.884],
  [0.888, 0.906],
];

const money = (value) => `$${value.toFixed(2)}`;

function CostCard({ item, progress, range }) {
  const reveal = useTransform(progress, [range[0], range[1]], [0, 1]);
  const y = useTransform(progress, [range[0], range[1]], [22, 0]);
  const scale = useTransform(progress, [range[0], range[1]], [0.96, 1]);
  const glow = useTransform(progress, [range[0], range[1]], [0, 1]);
  const borderColor = useTransform(glow, [0, 1], item.total ? ['rgba(183,208,204,0.2)', 'rgba(183,208,204,0.7)'] : ['rgba(119,77,120,0.15)', 'rgba(119,77,120,0.55)']);

  return (
    <motion.article
      className={`relative overflow-hidden rounded-2xl border p-2.5 shadow-[0_18px_42px_-30px_rgba(81,48,82,0.55)] sm:rounded-[22px] sm:p-3.5 ${
        item.total ? 'bg-plum-deep text-cream-soft' : 'bg-cream text-plum'
      }`}
      style={{ opacity: reveal, y, scale, borderColor }}
    >
      <div className="relative flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={`text-[7px] font-bold uppercase tracking-[0.2em] ${item.total ? 'text-mint/60' : 'text-plum/40'}`}>
            {item.label}
          </p>
          <h3 className={`mt-1 font-display text-[15px] font-semibold leading-none sm:text-[18px] ${item.total ? 'text-cream-soft' : 'text-plum'}`}>
            {item.title}
          </h3>
        </div>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${item.total ? 'border-mint/20 bg-plum' : 'border-plum/12 bg-cream-soft'}`}>
          <JewelIcon type={item.jewel} className="h-7 w-7 sm:h-8 sm:w-8" />
        </div>
      </div>

      <div className="relative mt-2 flex items-end justify-between gap-2">
        <p className={`text-[8px] font-semibold uppercase tracking-[0.08em] ${item.total ? 'text-mint/55' : 'text-plum/45'}`}>
          {item.spec}
        </p>
        <div className="text-right">
          <motion.span
            key={item.price}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-block font-display text-[22px] font-semibold leading-none sm:text-[26px] ${item.total ? 'text-mint' : 'text-plum'}`}
          >
            {item.price}
          </motion.span>
          <span className={`ml-1 text-[7px] font-bold uppercase tracking-[0.12em] ${item.total ? 'text-cream/35' : 'text-plum/35'}`}>
            /mes
          </span>
        </div>
      </div>

      <p className={`relative mt-1.5 line-clamp-3 text-[8.5px] leading-snug sm:text-[9.5px] ${item.total ? 'text-cream/55' : 'text-plum/55'}`}>
        {item.detail}
      </p>
    </motion.article>
  );
}

function CostTable({ activeId }) {
  let previousGroup = '';

  return (
    <div className="px-4 py-4 sm:px-6 sm:py-5">
      <p className="max-w-3xl text-[12px] leading-relaxed text-plum/65">
        Región <strong className="font-semibold text-plum">us-east-1</strong>, diciembre 2026. El escenario medio es la base: 100 usuarios, 3 prendas sin fondo, 20 mensajes de chat y 30 correos por usuario. El alto multiplica ese uso por diez.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-plum/10">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="bg-plum text-cream">
              <th className="px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em]">Servicio</th>
              <th className="px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em]">Precio unitario</th>
              <th className="px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em]">Base</th>
              {COST_SCENARIOS.map((scenario) => (
                <th
                  key={scenario.id}
                  className={`px-3 py-2.5 text-right text-[9px] font-bold uppercase tracking-[0.14em] ${
                    scenario.id === activeId ? 'bg-mint text-plum' : ''
                  }`}
                >
                  {scenario.label}
                  {scenario.recommended ? ' · base' : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COST_SERVICES.map((service) => {
              const showGroup = service.group !== previousGroup;
              previousGroup = service.group;
              return (
                <tr key={service.name} className="border-t border-plum/10 bg-cream even:bg-cream-soft/70">
                  <td className="px-3 py-2 align-top">
                    {showGroup && (
                      <p className="mb-0.5 text-[8px] font-bold uppercase tracking-[0.16em] text-mauve">{service.group}</p>
                    )}
                    <p className="text-[12px] font-semibold text-plum">{service.name}</p>
                  </td>
                  <td className="px-3 py-2 align-top text-[11px] text-plum/75">{service.unit}</td>
                  <td className="px-3 py-2 align-top text-[11px] text-plum/60">{service.basis}</td>
                  {['min', 'mid', 'high'].map((key) => (
                    <td
                      key={key}
                      className={`px-3 py-2 text-right align-top font-display text-[14px] text-plum ${
                        key === activeId ? 'bg-mint/35 font-semibold' : ''
                      }`}
                    >
                      {money(service[key])}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-plum/15 bg-plum-deep text-cream-soft">
              <td className="px-3 py-3 font-display text-[16px]" colSpan={3}>
                Total oficial del escenario
              </td>
              {['min', 'mid', 'high'].map((key) => (
                <td key={key} className={`px-3 py-3 text-right font-display text-[18px] ${key === activeId ? 'text-mint' : 'text-cream'}`}>
                  {money(COST_TOTALS[key])}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <ul className="mt-4 space-y-1.5">
        {COST_FREE_NOTES.map((note) => (
          <li key={note} className="text-[11px] leading-relaxed text-plum/60">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StageCosts({ progress, active = false }) {
  const [scenarioId, setScenarioId] = useState('mid');
  const [tableOpen, setTableOpen] = useState(false);
  const scenario = COST_SCENARIOS.find((item) => item.id === scenarioId);
  const cards = costsForScenario(scenarioId);
  const canClick = active ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <ScrollStage progress={progress} enter={[0.808, 0.83]} exit={[0.908, 0.93]}>
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <div className="flex items-start justify-between gap-6">
          <StageHeading
            index="05"
            eyebrow="Estimación de costos AWS"
            title="Un presupuesto que brilla,"
            highlight="sin excederse."
            subtitle="Tres escenarios en us-east-1, diciembre 2026. El medio es la base recomendada para la defensa."
          />
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-plum/15 bg-cream px-3 py-2 text-plum/55 shadow-card sm:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-plum/60" />
            <span className="text-[8px] font-bold uppercase tracking-[0.16em]">AWS Budgets · $20</span>
          </div>
        </div>

        <div className={`${canClick} mt-2 flex flex-wrap items-center gap-1.5 sm:mt-3`}>
          {COST_SCENARIOS.map((item) => {
            const selected = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setScenarioId(item.id)}
                className={`rounded-full border px-3 py-1.5 text-left transition-colors ${
                  selected ? 'border-plum bg-plum text-cream shadow-card' : 'border-plum/15 bg-cream text-plum hover:border-plum/35'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em]">{item.label}</span>
                  {item.recommended && (
                    <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em] ${selected ? 'bg-mint text-plum' : 'bg-mint/70 text-plum'}`}>
                      Base
                    </span>
                  )}
                  <span className={`font-display text-[13px] leading-none ${selected ? 'text-mint' : 'text-plum'}`}>{item.total}</span>
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setTableOpen(true)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-plum/20 bg-cream-soft px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-plum hover:border-plum/40"
          >
            <Table2 className="h-3.5 w-3.5" />
            Ver tabla detallada por servicio y precios unitarios
          </button>
        </div>

        <div className="mt-2 grid min-h-0 flex-1 grid-rows-[0.72fr_1.28fr] gap-3 sm:mt-3 lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-10">
          <div className="relative flex min-h-0 items-center justify-center">
            <div className="relative h-full max-h-[42vh] w-full max-w-[470px]">
              <JewelryBox progress={progress} />
            </div>
            <div className="absolute -right-1 top-1 hidden rotate-3 items-center gap-2 rounded-2xl border border-plum/15 bg-cream px-3 py-2 shadow-card sm:flex lg:-right-3">
              <BadgeDollarSign className="h-4 w-4 text-plum/60" />
              <div>
                <motion.p
                  key={scenario.total}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-[13px] font-semibold leading-none text-plum"
                >
                  {scenario.total}
                </motion.p>
                <p className="mt-0.5 text-[6.5px] font-bold uppercase tracking-[0.16em] text-plum/40">
                  {scenario.label} · {scenario.audience}
                </p>
              </div>
            </div>
          </div>

          <div className="grid min-h-0 grid-cols-2 gap-2 sm:gap-2.5">
            {cards.map((item, index) => (
              <CostCard key={item.id} item={item} progress={progress} range={RANGES[index]} />
            ))}
          </div>
        </div>
      </div>

      <DetailModal
        open={tableOpen}
        eyebrow="05 · Estimación de costos AWS"
        title="Tabla por servicio y precios unitarios"
        onClose={() => setTableOpen(false)}
      >
        <CostTable activeId={scenarioId} />
      </DetailModal>
    </ScrollStage>
  );
}
