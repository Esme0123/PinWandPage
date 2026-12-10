import { useEffect, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Database, Monitor, Server, Workflow, Quote, ZoomIn, ZoomOut } from 'lucide-react';
import ScrollStage from '../ui/ScrollStage';
import StageHeading from '../ui/StageHeading';
import DetailModal from '../ui/DetailModal';
import Mannequin from '../illustrations/Mannequin';
import AvatarVideo from '../ui/AvatarVideo';
import AwsArchitectureDiagram from '../diagrams/AwsArchitectureDiagram';
import { ARCHITECTURE } from '../../data/content';

const ICONS = {
  browser: Monitor,
  server: Server,
  database: Database,
  workflow: Workflow,
};

export const DRESS_RANGES = [
  [0.565, 0.6],
  [0.625, 0.66],
  [0.685, 0.72],
  [0.745, 0.78],
];

const RANGES = DRESS_RANGES;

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
  const cardBg = useTransform(glow, [0, 1], ['#43274a', '#774d78']);
  const cardShadow = useTransform(glow, [0, 1], ['none', '0 0 0 1px rgba(183,208,204,0.45)']);
  const Icon = ICONS[node.icon];

  return (
    <motion.div className="relative flex min-h-0 items-center pl-6" style={{ opacity: reveal, x }}>
      <div className="absolute left-[7px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-mint/40 bg-plum-deep">
        <motion.span className="absolute inset-[1px] rounded-full bg-mint shadow-[0_0_12px_rgba(183,208,204,0.8)]" style={{ opacity: glow }} />
      </div>

      <motion.div
        className="relative flex h-full w-full items-center gap-2.5 overflow-hidden rounded-xl border border-white/15 px-2.5 py-1.5 sm:gap-3 sm:rounded-2xl sm:px-3 sm:py-2"
        style={{ backgroundColor: cardBg, boxShadow: cardShadow }}
      >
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
          <p className="mt-1 hidden text-[9px] leading-snug text-cream/45 sm:line-clamp-2 sm:block md:text-[9.5px]">{node.text}</p>
          <div className="mt-1 hidden flex-wrap gap-1 lg:flex">
            {node.tags.map((tag) => (
              <span key={tag} className="rounded bg-plum-deep px-1.5 py-0.5 font-mono text-[7px] text-cream/55">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function StageArchitecture({ progress, active = false }) {
  const [diagramOpen, setDiagramOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [photoReady, setPhotoReady] = useState(false);

  useEffect(() => {
    const image = new Image();
    image.onload = () => setPhotoReady(true);
    image.src = '/arquitectura-aws.png';
  }, []);
  const lineScale = useTransform(progress, [0.565, 0.78], [0, 1]);
  const connectorPulse = useTransform(progress, [0.565, 0.78], [0.15, 1]);
  const canClick = active ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <ScrollStage progress={progress} enter={[0.555, 0.577]} exit={[0.786, 0.812]}>
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-14 pt-20 sm:px-8 sm:pt-24 lg:pr-24">
        <div className="flex items-start justify-between gap-6">
          <StageHeading
            index="04"
            eyebrow="Arquitectura de despliegue"
            title="La nube también"
            highlight="se viste por capas."
            subtitle="Arquitectura real de producción en AWS us-east-1: del borde HTTPS hasta el correo de las 07:00."
          />
          <div className="hidden w-[220px] shrink-0 items-start gap-2.5 xl:flex">
            <AvatarVideo
              person="mau"
              initialClassName="text-lg"
              className="mt-1 h-14 w-14 shrink-0 border-2 border-[#774D78]"
            />
            <div className="rounded-2xl rounded-tl-sm border border-plum/15 bg-cream px-3 py-2 shadow-card">
              <div className="flex items-center gap-1 text-plum/35">
                <Quote className="h-2.5 w-2.5" />
                <p className="text-[7px] font-bold uppercase tracking-[0.18em]">Mau · Infra</p>
              </div>
              <p className="mt-1 text-[9px] italic leading-snug text-plum/60">“Sin llaves estáticas: el rol pinwand-ec2-role viste a la instancia.”</p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-rows-[0.7fr_1.3fr] gap-2 sm:mt-4 lg:grid-cols-[0.72fr_1.28fr] lg:grid-rows-1 lg:gap-8">
          <div className="relative flex min-h-0 items-center justify-center">
            <div className="relative h-full max-h-[52vh] w-full max-w-[310px]">
              <Mannequin progress={progress} />
            </div>

            <div className="absolute -bottom-1 left-0 hidden items-center gap-2 rounded-xl border border-plum/15 bg-cream p-1.5 pr-3 shadow-card sm:flex">
              <AvatarVideo person="mau" initialClassName="text-base" className="h-14 w-14 border-2 border-[#774D78]" />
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

          <div className="relative flex min-h-0 overflow-hidden rounded-[20px] border border-white/15 bg-plum-deep p-2 shadow-atelier sm:rounded-[26px] sm:p-3">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(183,208,204,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(183,208,204,0.06)_1px,transparent_1px)] bg-[size:26px_26px]" />
            <div className="relative flex min-h-0 w-full flex-col">
              <div className="flex items-center justify-between px-2 pb-1.5 sm:pb-2">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_12px_rgba(183,208,204,0.9)]" />
                  <p className="text-[7px] font-bold uppercase tracking-[0.24em] text-cream/50 sm:text-[8px]">Deployment map · us-east-1</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setDiagramOpen(true);
                  }}
                  className={`${canClick} inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[7px] font-bold uppercase tracking-[0.14em] text-mint transition-colors hover:bg-mint hover:text-plum sm:text-[8px]`}
                >
                  <ZoomIn className="h-3 w-3" />
                  Ver diagrama completo de arquitectura AWS
                </button>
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

      <DetailModal
        open={diagramOpen}
        eyebrow="04 · Arquitectura de despliegue"
        title="Diagrama completo de arquitectura AWS"
        onClose={() => setDiagramOpen(false)}
      >
        <div className="flex items-center justify-between gap-3 border-b border-plum/10 px-5 py-3 sm:px-6">
          <p className="text-[10px] leading-relaxed text-plum/60">
            Producción en us-east-1. Acerca el diagrama durante la exposición.
          </p>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(1, Number((value - 0.25).toFixed(2))))}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-plum/15 text-plum hover:bg-cream-soft"
              aria-label="Alejar"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="h-8 rounded-full border border-plum/15 px-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-plum hover:bg-cream-soft"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(2.5, Number((value + 0.25).toFixed(2))))}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-plum/15 text-plum hover:bg-cream-soft"
              aria-label="Acercar"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <div className="overflow-auto bg-cream-soft p-4 sm:p-6">
          <div style={{ width: `${zoom * 100}%` }}>
            {photoReady ? (
              <img
                src="/arquitectura-aws.png"
                alt="Diagrama oficial de despliegue de PinWand en AWS"
                className="h-auto w-full rounded-2xl border border-plum/10 bg-cream"
                onError={() => setPhotoReady(false)}
              />
            ) : (
              <AwsArchitectureDiagram />
            )}
          </div>
        </div>
      </DetailModal>
    </ScrollStage>
  );
}
