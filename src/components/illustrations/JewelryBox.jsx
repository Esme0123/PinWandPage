import { useId } from 'react';
import { motion, useTransform } from 'framer-motion';
import { JewelGlyph } from './JewelIcon';

function JewelSlot({ progress, range, x, y, type, label }) {
  const p = useTransform(progress, range, [0, 1]);
  const scale = useTransform(p, [0, 1], [0.88, 1.1]);
  const opacity = useTransform(p, [0, 1], [0.48, 1]);
  const glow = useTransform(p, [0, 1], [0.08, 0.95]);
  const labelOpacity = useTransform(p, [0, 1], [0.35, 0.9]);

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-70" y="-52" width="140" height="104" rx="16" fill="#4c2c50" />
      <rect x="-64" y="-46" width="128" height="92" rx="12" fill="url(#slot-velvet)" />
      <rect x="-64" y="-46" width="128" height="92" rx="12" fill="none" stroke="#c7a15a" strokeWidth="1.2" opacity="0.55" />
      <motion.circle cx="0" cy="-5" r="46" fill="#b7d0cc" style={{ opacity: glow }} filter="url(#jewel-glow)" />
      <motion.g style={{ scale, opacity }}>
        <JewelGlyph type={type} />
      </motion.g>
      <motion.text
        x="0"
        y="38"
        textAnchor="middle"
        fill="#f1e3c4"
        fontSize="8"
        fontWeight="700"
        letterSpacing="2.2"
        style={{ opacity: labelOpacity }}
      >
        {label}
      </motion.text>
    </g>
  );
}

export default function JewelryBox({ progress }) {
  const id = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 500 460" className="h-full w-full" role="img" aria-label="Joyero de costos AWS">
      <defs>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#af8eb1" />
          <stop offset="55%" stopColor="#8b5f8d" />
          <stop offset="100%" stopColor="#5c3960" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#d3b9d3" />
          <stop offset="42%" stopColor="#a87fa9" />
          <stop offset="100%" stopColor="#6f4872" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0dba6" />
          <stop offset="50%" stopColor="#c7a15a" />
          <stop offset="100%" stopColor="#9a7137" />
        </linearGradient>
        <radialGradient id={`${id}-inner`} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#f8efd9" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#d9c2a0" stopOpacity="0.15" />
        </radialGradient>
        <linearGradient id={`${id}-slot`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#563259" />
          <stop offset="100%" stopColor="#362039" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#513052" floodOpacity="0.28" />
        </filter>
        <linearGradient id="slot-velvet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b355e" />
          <stop offset="100%" stopColor="#39203c" />
        </linearGradient>
        <filter id="jewel-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <ellipse cx="252" cy="433" rx="188" ry="18" fill="#513052" opacity="0.15" />

      <g filter={`url(#${id}-shadow)`}>
        <path d="M76 181 99 37c2-13 13-23 26-23h250c13 0 24 10 26 23l23 144Z" fill={`url(#${id}-lid)`} />
        <path d="M92 172 113 47c1-8 8-14 16-14h242c8 0 15 6 16 14l21 125Z" fill={`url(#${id}-inner)`} opacity="0.8" />
        <path d="M76 181 99 37c2-13 13-23 26-23h250c13 0 24 10 26 23l23 144Z" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" />
        <path d="M64 181h372c13 0 24 11 24 24v207c0 13-11 24-24 24H64c-13 0-24-11-24-24V205c0-13 11-24 24-24Z" fill={`url(#${id}-base)`} />
        <path d="M40 205c0-13 11-24 24-24h372c13 0 24 11 24 24v16H40Z" fill="#c3a4c5" opacity="0.45" />
        <path d="M64 181h372c13 0 24 11 24 24v207c0 13-11 24-24 24H64c-13 0-24-11-24-24V205c0-13 11-24 24-24Z" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" />
        <path d="M84 194h332" stroke="#f8efd9" strokeWidth="1" opacity="0.28" />
        <path d="M47 397h406" stroke="#3f2542" strokeWidth="2" opacity="0.6" />
        <path d="M74 37c-14 4-22 16-24 30" stroke="#f1e3c4" strokeWidth="2" opacity="0.5" fill="none" />
        <path d="M426 37c14 4 22 16 24 30" stroke="#f1e3c4" strokeWidth="2" opacity="0.5" fill="none" />
        <path d="M235 181v-18c0-8 7-15 15-15s15 7 15 15v18" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" />
        <rect x="236" y="407" width="28" height="16" rx="5" fill={`url(#${id}-gold)`} />
        <circle cx="250" cy="415" r="2.5" fill="#774d78" />
      </g>

      <g>
        <JewelSlot progress={progress} range={[0.775, 0.8]} x={154} y={249} type="necklace" label="CÓMPUTO" />
        <JewelSlot progress={progress} range={[0.805, 0.83]} x={346} y={249} type="ring" label="RDS" />
        <JewelSlot progress={progress} range={[0.835, 0.86]} x={154} y={359} type="bracelet" label="BEDROCK" />
        <JewelSlot progress={progress} range={[0.865, 0.89]} x={346} y={359} type="glasses" label="TOTAL" />
      </g>

      <g fill="#f1e3c4" opacity="0.65">
        <path d="M99 80c2-2 5-2 7 0-2 2-5 2-7 0Z" />
        <path d="M406 100c1-1 3-1 4 0-1 1-3 1-4 0Z" />
        <path d="M221 51c1-1 3-1 4 0-1 1-3 1-4 0Z" />
      </g>
    </svg>
  );
}
