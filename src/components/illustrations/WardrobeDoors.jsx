import { useId } from 'react';
import { motion, useTransform } from 'framer-motion';

function DoorFace({ side }) {
  const id = useId().replace(/:/g, '');
  const isLeft = side === 'left';

  return (
    <svg viewBox="0 0 600 1000" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id={`${id}-wood`} x1={isLeft ? '0' : '1'} y1="0" x2={isLeft ? '1' : '0'} y2="0.4">
          <stop offset="0%" stopColor="#ead8b7" />
          <stop offset="34%" stopColor="#f4e7cb" />
          <stop offset="68%" stopColor="#e7d1ab" />
          <stop offset="100%" stopColor="#dcc39b" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1={isLeft ? '1' : '0'} y1="0" x2={isLeft ? '0' : '1'} y2="0">
          <stop offset="0%" stopColor="#774d78" stopOpacity="0.2" />
          <stop offset="40%" stopColor="#774d78" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#774d78" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-molding`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf2df" />
          <stop offset="100%" stopColor="#e2cba4" />
        </linearGradient>
      </defs>

      <rect width="600" height="1000" fill={`url(#${id}-wood)`} />
      <rect x="28" y="24" width="544" height="952" rx="6" fill="none" stroke="#774d78" strokeOpacity="0.26" strokeWidth="3" />
      <rect x="48" y="44" width="504" height="912" rx="3" fill="none" stroke="#774d78" strokeOpacity="0.12" strokeWidth="1" />

      <path
        d="M73 330V146c0-52 36-84 92-84h270c56 0 92 32 92 84v184Z"
        fill={`url(#${id}-molding)`}
        stroke="#774d78"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <path
        d="M105 304V164c0-33 22-55 58-55h274c36 0 58 22 58 55v140Z"
        fill="#f0e1c2"
        stroke="#774d78"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <path d="M300 110v-28M270 96c12-16 48-16 60 0" fill="none" stroke="#c7a15a" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      <circle cx="300" cy="105" r="4" fill="#c7a15a" />

      <rect x="73" y="354" width="454" height="276" rx="3" fill={`url(#${id}-molding)`} stroke="#774d78" strokeOpacity="0.24" strokeWidth="2" />
      <rect x="101" y="382" width="398" height="220" rx="2" fill="#f0e1c2" stroke="#774d78" strokeOpacity="0.18" strokeWidth="1.5" />
      <path d="M300 384v218M103 492h396" stroke="#774d78" strokeOpacity="0.08" strokeWidth="1.5" />

      <rect x="73" y="654" width="454" height="268" rx="3" fill={`url(#${id}-molding)`} stroke="#774d78" strokeOpacity="0.24" strokeWidth="2" />
      <rect x="101" y="682" width="398" height="212" rx="2" fill="#f0e1c2" stroke="#774d78" strokeOpacity="0.18" strokeWidth="1.5" />

      <path d="M64 28c10 20 22 32 44 38M536 28c-10 20-22 32-44 38" fill="none" stroke="#c7a15a" strokeWidth="1.5" opacity="0.45" strokeLinecap="round" />
      <rect width="600" height="1000" fill={`url(#${id}-shade)`} />
      <rect x="0" y="0" width="600" height="1000" fill="#774d78" opacity="0.015" />
    </svg>
  );
}

function DoorHandle() {
  return (
    <div className="relative flex h-20 w-16 flex-col items-center justify-center">
      <div className="absolute h-20 w-1 rounded-full bg-gradient-to-b from-gold-soft via-gold to-plum/40 opacity-70" />
      <div className="relative h-9 w-9 rounded-full border border-gold-soft/80 bg-gradient-to-br from-cream-soft via-gold-soft to-gold shadow-[0_4px_14px_rgba(81,48,82,0.4)]">
        <div className="absolute left-2 top-1.5 h-2.5 w-2.5 rounded-full bg-white/70 blur-[1px]" />
      </div>
      <div className="mt-2 h-3 w-7 rounded-full border border-plum/25 bg-plum/85" />
    </div>
  );
}

export default function WardrobeDoors({ progress }) {
  const leftRotate = useTransform(progress, [0.005, 0.15], [0, -102]);
  const rightRotate = useTransform(progress, [0.005, 0.15], [0, 102]);
  const leftX = useTransform(progress, [0.005, 0.15], [0, -18]);
  const rightX = useTransform(progress, [0.005, 0.15], [0, 18]);
  const opacity = useTransform(progress, [0.16, 0.195], [1, 0]);
  const shade = useTransform(progress, [0.005, 0.15], [0.08, 0.7]);

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-30" style={{ opacity, perspective: 1900 }}>
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 origin-left"
        style={{ rotateY: leftRotate, x: leftX, transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
      >
        <DoorFace side="left" />
        <motion.div className="absolute inset-0 bg-plum" style={{ opacity: shade }} />
        <div className="absolute right-[5.5%] top-1/2 -translate-y-1/2">
          <DoorHandle />
        </div>
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-plum/30 to-transparent" />
      </motion.div>

      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 origin-right"
        style={{ rotateY: rightRotate, x: rightX, transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
      >
        <DoorFace side="right" />
        <motion.div className="absolute inset-0 bg-plum" style={{ opacity: shade }} />
        <div className="absolute left-[5.5%] top-1/2 -translate-y-1/2">
          <DoorHandle />
        </div>
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-plum/30 to-transparent" />
      </motion.div>

      <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-plum/50 via-plum/10 to-plum/50" />
    </motion.div>
  );
}
