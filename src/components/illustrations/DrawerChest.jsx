import { motion, useTransform } from 'framer-motion';

function Drawer({ progress, range, index, title }) {
  const open = useTransform(progress, range, [0, 1]);
  const y = useTransform(open, [0, 1], [0, 30]);
  const z = useTransform(open, [0, 1], [0, 52]);
  const scale = useTransform(open, [0, 1], [1, 1.025]);
  const rotateX = useTransform(open, [0, 1], [0, -4]);
  const cavityGlow = useTransform(open, [0, 1], [0, 0.9]);
  const handleY = useTransform(open, [0, 1], [0, 3]);

  return (
    <div className="relative h-[98px]" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-x-3 top-1 h-[92px] overflow-hidden rounded-[10px] bg-plum-ink/85 shadow-[inset_0_8px_22px_rgba(0,0,0,0.5)]">
        <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,#b7d0cc_0%,#774d78_42%,#352137_100%)]" style={{ opacity: cavityGlow }} />
        <div className="absolute inset-x-5 bottom-2 h-px bg-cream/20" />
      </div>

      <motion.div
        className="absolute inset-x-0 top-0 h-[96px] rounded-xl border border-cream/80 bg-gradient-to-br from-[#f9efd9] via-[#efe0c2] to-[#ddc6a4] px-5 py-3 shadow-[0_12px_24px_-14px_rgba(53,33,55,0.5)]"
        style={{ y, z, scale, rotateX, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      >
        <div className="flex h-full items-center justify-between">
          <div>
            <p className="eyebrow text-plum/45">Cajón {String(index + 1).padStart(2, '0')}</p>
            <p className="mt-1 font-display text-[17px] font-medium leading-none text-plum">{title}</p>
          </div>
          <motion.div className="relative h-7 w-14 rounded-full border border-gold-soft/80 bg-gradient-to-b from-gold-soft to-gold shadow-[0_3px_8px_rgba(81,48,82,0.25)]" style={{ y: handleY }}>
            <div className="absolute inset-x-3 top-1 h-1 rounded-full bg-white/50" />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-plum/50" />
          </motion.div>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/50" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-xl bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </div>
  );
}

export default function DrawerChest({ progress }) {
  return (
    <div className="relative mx-auto w-[290px] max-w-full sm:w-[330px]" style={{ perspective: '1000px' }}>
      <div className="absolute -inset-8 rounded-[40px] bg-mauve/15 blur-2xl" />
      <div className="relative rounded-[24px] border border-plum/15 bg-gradient-to-br from-[#9d789e] via-[#7c537d] to-[#59385c] p-3 shadow-atelier">
        <div className="absolute -top-3 left-6 right-6 h-5 rounded-t-xl border border-plum/20 bg-gradient-to-b from-[#e6d3b2] to-[#c3a57e] shadow-md" />
        <div className="rounded-[16px] bg-cream-deep/20 p-3 ring-1 ring-inset ring-white/10">
          <div className="mb-3 flex items-center justify-between px-2 pt-1">
            <p className="eyebrow text-cream/70">Atelier / Closet</p>
            <div className="h-2 w-2 rounded-full bg-mint shadow-[0_0_14px_rgba(183,208,204,0.9)]" />
          </div>
          <div className="space-y-2">
            <Drawer progress={progress} range={[0.18, 0.225]} index={0} title="Visibilidad" />
            <Drawer progress={progress} range={[0.235, 0.28]} index={1} title="Contexto" />
            <Drawer progress={progress} range={[0.285, 0.325]} index={2} title="Escalabilidad" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between px-3 pb-1">
          <span className="h-px flex-1 bg-cream/20" />
          <span className="px-3 font-display text-xs italic text-cream/60">PinWand</span>
          <span className="h-px flex-1 bg-cream/20" />
        </div>
      </div>
      <div className="absolute -bottom-5 left-8 h-5 w-4 rounded-b-md bg-plum-deep/70" />
      <div className="absolute -bottom-5 right-8 h-5 w-4 rounded-b-md bg-plum-deep/70" />
    </div>
  );
}
