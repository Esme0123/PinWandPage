import { motion } from 'framer-motion';

export default function ProgressChrome({ progress, percent, activeSection }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-50">
      <div className="h-[3px] w-full bg-plum/10">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-plum via-mauve to-mint"
          style={{ scaleX: progress }}
        />
      </div>
      <div className="flex items-center justify-between px-4 pt-4 sm:px-7 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-plum/25 bg-cream/55 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-plum" />
            <span className="absolute inset-0 animate-ping rounded-full border border-plum/20" />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-plum/70">PinWand</p>
            <p className="hidden text-[8px] uppercase tracking-[0.2em] text-plum/40 sm:block">Cloud Atelier · 2026</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-[8px] font-semibold uppercase tracking-[0.24em] text-plum/45 md:block">
            {String(activeSection + 1).padStart(2, '0')} / 06
          </span>
          <div className="rounded-full border border-plum/15 bg-cream/55 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-plum/70 backdrop-blur-md">
            {String(percent).padStart(2, '0')}%
          </div>
        </div>
      </div>
    </div>
  );
}
