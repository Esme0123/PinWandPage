import { motion, useTransform } from 'framer-motion';
import { Database, Monitor, Server, Workflow, ArrowRight, Quote } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import Mannequin from '../illustrations/Mannequin';
import TeamAvatar from '../illustrations/TeamAvatar';
import { ARCHITECTURE, S3_FOLDERS } from '../../data/content';

const ICONS = {
  browser: Monitor,
  server: Server,
  database: Database,
  workflow: Workflow,
};

const RANGES = [
  [0.575, 0.605],
  [0.615, 0.645],
  [0.655, 0.685],
  [0.695, 0.722],
];

function DressStep({ progress, range }) {
  const scaleX = useTransform(progress, range, [0, 1]);

  return (
    <span className="h-1 w-5 overflow-hidden rounded-full bg-plum/10">
      <motion.span className="block h-full origin-left bg-mint" style={{ scaleX }} />
    </span>
  );
}

function ArchitectureNode({ node, progress, range, index }) {
  const reveal = useTransform(progress, [range[0], range[1]], [0.28, 1]);
  const x = useTransform(progress, [range[0], range[1]], [16, 0]);
  const glow = useTransform(progress, [range[0], range[1]], [0, 1]);
  const Icon = ICONS[node.icon];

  return (
    <motion.div className="relative flex min-h-0 items-center pl-6" style={{ opacity: reveal, x }}>
      <div className="absolute left-[7px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-mint/40 bg-plum-deep">
        <motion.span className="absolute inset-[1px] rounded-full bg-mint shadow-[0_0_12px_rgba(183,208,204,0.8)]" style={{ opacity: glow }} />
      </div>

      <div className="relative flex h-full w-full items-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.055] px-2.5 py-1.5 backdrop-blur-md sm:gap-3 sm:rounded-2xl sm:px-3 sm:py-2">
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(183,208,204,0.18),rgba(183,208,204,0.02))]"
          style={{ opacity: glow }}
        />
        <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-mint/20 bg-mint/10 text-mint sm:h-9 sm:w-9 sm:rounded-xl">
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.6} />
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-baseline gap-2">
              <h3 className="font-display text-[13px] font-semibold leading-none text-cream-soft sm:text-[16px]">{node.title}</h3>
              <span className="hidden truncate text-[8px] font-bold uppercase tracking-[0.16em] text-mint/55 sm:block">{node.layer}</span>
            </div>
            <span className="shrink-0 font-mono text-[8px] text-cream/25">0{index + 1}</span>
          </div>
          <p className="mt-1 truncate text-[8.5px] font-semibold uppercase tracking-[0.11em] text-mint/75 sm:text-[9px]">{node.tech}</p>
          <p className="mt-1 hidden text-[9.5px] leading-snug text-cream/45 md:block">{node.text}</p>
          {index === 2 && (
            <div className="mt-1 hidden flex-wrap gap-1 lg:flex">
              {S3_FOLDERS.map((folder) => (
                <span key={folder} className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[7px] text-cream/40">
                  {folder}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function StageArchitecture({ progress }) {
  const lineScale = useTransform(progress, [0.575, 0.722], [0, 1]);
  const connectorPulse = useTransform(progress, [0.575, 0.722], [0.15, 1]);

  return (
    <ScrollStage progress={progress} enter={[0.555, 0.577]} exit={[0.731, 0.758]}>
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-14 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <div className="flex items-start justify-between gap-6">
          <StageHeading
            index="04"
            eyebrow="Arquitectura de despliegue"
            title="La nube también"
            highlight="se viste por capas."
            subtitle="Cada prenda colocada activa un nodo real del despliegue en AWS."
          />
          <div className="hidden w-[220px] shrink-0 items-start gap-2.5 xl:flex">
            <div className="mt-1 h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/70 bg-mauve/25">
              <TeamAvatar person="mau" className="h-full w-full translate-y-1" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-white/70 bg-cream/60 px-3 py-2 shadow-card backdrop-blur-lg">
              <div className="flex items-center gap-1 text-plum/35">
                <Quote className="h-2.5 w-2.5" />
                <p className="text-[7px] font-bold uppercase tracking-[0.18em]">Mau · Infra</p>
              </div>
              <p className="mt-1 text-[9px] italic leading-snug text-plum/60">“EC2, RDS e IAM: el guardarropa también necesita permisos.”</p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-rows-[0.7fr_1.3fr] gap-2 sm:mt-4 lg:grid-cols-[0.72fr_1.28fr] lg:grid-rows-1 lg:gap-8">
          <div className="relative flex min-h-0 items-center justify-center">
            <div className="absolute h-[78%] w-[78%] rounded-full bg-[radial-gradient(circle,rgba(183,208,204,0.34),rgba(241,227,196,0.1)_58%,transparent_74%)] blur-2xl" />
            <div className="relative h-full max-h-[52vh] w-full max-w-[310px]">
              <Mannequin progress={progress} />
            </div>

            <div className="absolute -bottom-1 left-0 hidden items-center gap-2 rounded-xl border border-white/60 bg-cream/60 p-1.5 pr-3 shadow-card backdrop-blur-lg sm:flex">
              <div className="h-8 w-8 overflow-hidden rounded-full bg-mauve/25">
                <TeamAvatar person="mau" className="h-full w-full translate-y-0.5" />
              </div>
              <div>
                <p className="font-display text-[11px] font-semibold leading-none text-plum">Mau</p>
                <p className="mt-0.5 text-[6.5px] font-bold uppercase tracking-[0.16em] text-plum/40">AWS Infrastructure</p>
              </div>
            </div>

            <div className="absolute bottom-2 right-1 hidden text-right lg:block">
              <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-plum/35">Dress sequence</p>
              <div className="mt-1 flex justify-end gap-1">
                {[0, 1, 2, 3].map((step) => (
                  <DressStep key={step} progress={progress} range={RANGES[step]} />
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex min-h-0 overflow-hidden rounded-[20px] border border-white/15 bg-plum-deep/85 p-2 shadow-atelier sm:rounded-[26px] sm:p-3">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:26px_26px]" />
            <div className="relative flex min-h-0 w-full flex-col">
              <div className="flex items-center justify-between px-2 pb-1.5 sm:pb-2">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_12px_rgba(183,208,204,0.9)]" />
                  <p className="text-[7px] font-bold uppercase tracking-[0.24em] text-cream/50 sm:text-[8px]">Deployment map · AWS</p>
                </div>
                <div className="flex items-center gap-1 text-mint/70">
                  <span className="text-[7px] font-bold uppercase tracking-[0.16em]">Live</span>
                  <ArrowRight className="h-2.5 w-2.5" />
                </div>
              </div>

              <div className="relative grid min-h-0 flex-1 grid-rows-4">
                <div className="absolute bottom-4 left-[10px] top-4 w-px bg-white/10" />
                <motion.div
                  className="absolute bottom-4 left-[10px] top-4 w-px origin-top bg-gradient-to-b from-mint via-mauve to-gold"
                  style={{ scaleY: lineScale }}
                />
                <motion.div
                  className="absolute left-[10px] top-[4%] z-10 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cream shadow-[0_0_16px_rgba(255,248,232,0.9)]"
                  style={{ opacity: connectorPulse }}
                />
                {ARCHITECTURE.map((node, index) => (
                  <ArchitectureNode key={node.id} node={node} index={index} progress={progress} range={RANGES[index]} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
