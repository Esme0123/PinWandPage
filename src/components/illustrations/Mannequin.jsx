import { useId } from 'react';
import { motion, useTransform } from 'framer-motion';

const TOP_RANGE = [0.565, 0.6];
const PANTS_RANGE = [0.625, 0.66];
const JACKET_RANGE = [0.685, 0.72];
const ACCESSORIES_RANGE = [0.745, 0.78];

export default function Mannequin({ progress }) {
  const id = useId().replace(/:/g, '');

  const top = useTransform(progress, TOP_RANGE, [0, 1]);
  const pants = useTransform(progress, PANTS_RANGE, [0, 1]);
  const jacket = useTransform(progress, JACKET_RANGE, [0, 1]);
  const accessories = useTransform(progress, ACCESSORIES_RANGE, [0, 1]);

  const topX = useTransform(progress, TOP_RANGE, [-104, 0]);
  const topY = useTransform(progress, TOP_RANGE, [-26, 0]);
  const pantsX = useTransform(progress, PANTS_RANGE, [-118, 0]);
  const pantsY = useTransform(progress, PANTS_RANGE, [-148, 0]);
  const jacketX = useTransform(progress, JACKET_RANGE, [-126, 0]);
  const jacketY = useTransform(progress, JACKET_RANGE, [-116, 0]);
  const accessoriesX = useTransform(progress, ACCESSORIES_RANGE, [64, 0]);
  const accessoriesY = useTransform(progress, ACCESSORIES_RANGE, [-72, 0]);

  const topScale = useTransform(progress, TOP_RANGE, [0.82, 1]);
  const pantsScale = useTransform(progress, PANTS_RANGE, [0.84, 1]);
  const jacketScale = useTransform(progress, JACKET_RANGE, [0.84, 1]);
  const accessoriesScale = useTransform(progress, ACCESSORIES_RANGE, [0.86, 1]);

  return (
    <svg viewBox="0 0 280 560" className="h-full w-full" role="img" aria-label="Maniquí de sastre vistiéndose por capas">
      <defs>
        <linearGradient id={`${id}-form`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eadbc0" />
          <stop offset="52%" stopColor="#d7c0a1" />
          <stop offset="100%" stopColor="#c4a987" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8e7e2" />
          <stop offset="100%" stopColor="#a9c8c3" />
        </linearGradient>
        <linearGradient id={`${id}-pants`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c3a4c5" />
          <stop offset="100%" stopColor="#98749a" />
        </linearGradient>
        <linearGradient id={`${id}-jacket`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5b8c" />
          <stop offset="56%" stopColor="#774d78" />
          <stop offset="100%" stopColor="#58365a" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3c98d" />
          <stop offset="100%" stopColor="#b68b43" />
        </linearGradient>
        <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b7d0cc" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#b7d0cc" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#513052" floodOpacity="0.18" />
        </filter>
      </defs>

      <g aria-hidden="true" opacity="0.92">
        <ellipse cx="52" cy="524" rx="36" ry="7" fill="#513052" opacity="0.12" />
        <rect x="49" y="150" width="6" height="374" rx="3" fill="#8a6a3f" />
        <rect x="16" y="146" width="74" height="6" rx="3" fill="#c7a15a" />
        <rect x="12" y="141" width="8" height="15" rx="4" fill="#a07d42" />
        <rect x="86" y="141" width="8" height="15" rx="4" fill="#a07d42" />
        <g fill="none" stroke="#a07d42" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M28 152v5l-8 10h16l-8-10" />
          <path d="M44 152v5l-8 10h16l-8-10" />
          <path d="M60 152v5l-8 10h16l-8-10" />
          <path d="M76 152v5l-8 10h16l-8-10" />
        </g>
      </g>

      <ellipse cx="140" cy="531" rx="94" ry="13" fill="#513052" opacity="0.12" />
      <path d="M95 506h90l17 23H78Z" fill="#513052" />
      <path d="M82 500h116l12 12H70Z" fill={`url(#${id}-gold)`} />
      <rect x="133" y="420" width="14" height="88" rx="7" fill="#774d78" />
      <ellipse cx="140" cy="421" rx="27" ry="7" fill="#5f3b61" />

      <circle cx="140" cy="272" r="132" fill={`url(#${id}-halo)`} />

      <g filter={`url(#${id}-shadow)`}>
        <rect x="128" y="92" width="24" height="36" rx="10" fill="#cdb392" />
        <path d="M115 126c8-8 42-8 50 0l12 10c12 19 17 38 14 61-3 22-10 37-13 59-4 28-2 54 6 72 5 12 0 23-18 28-16 5-44 5-60 0-18-5-23-16-18-28 8-18 10-44 6-72-3-22-10-37-13-59-3-23 2-42 14-61Z" fill={`url(#${id}-form)`} />
        <path d="M140 127v249" stroke="#a38a6c" strokeWidth="1.3" opacity="0.6" />
        <path d="M108 156c-5 34-1 63 2 92M172 156c5 34 1 63-2 92" stroke="#f8efd9" strokeWidth="1.5" opacity="0.5" fill="none" />
        <ellipse cx="140" cy="374" rx="34" ry="8" fill="#b69a78" opacity="0.3" />
      </g>

      <motion.g style={{ opacity: top, x: topX, y: topY, scale: topScale, transformOrigin: '140px 200px' }}>
        <path
          d="M117 125c7 7 39 7 46 0l18 12c6 22 7 47 6 67l-6 43c-14 8-58 8-72 0l-6-43c-1-20 0-45 6-67Z"
          fill={`url(#${id}-top)`}
        />
        <path d="M139 131c4 11 14 18 23 21-7 7-14 12-23 16-9-4-16-9-23-16 9-3 19-10 23-21Z" fill="#eef5f2" opacity="0.75" />
        <path d="M140 168v76" stroke="#8eb4af" strokeWidth="1.3" opacity="0.6" />
        <path d="M107 151c-2 29-1 58 2 83M173 151c2 29 1 58-2 83" stroke="#f8efd9" strokeWidth="1.5" opacity="0.45" fill="none" />
        <path d="M106 221c18 9 50 9 68 0" stroke="#8eb4af" strokeWidth="1.5" fill="none" opacity="0.6" />
      </motion.g>

      <motion.g style={{ opacity: pants, x: pantsX, y: pantsY, scale: pantsScale, transformOrigin: '140px 310px' }}>
        <path
          d="M108 218c18 8 46 8 64 0l7 37c2 29 1 55-3 81l-11 62h-24l-1-102-1 102h-24l-11-62c-4-26-5-52-3-81Z"
          fill={`url(#${id}-pants)`}
        />
        <path d="M106 219c18 8 50 8 68 0l1 11c-19 8-51 8-70 0Z" fill="#774d78" />
        <path d="M140 229v59M111 238c-1 28-1 54 1 78M169 238c1 28 1 54-1 78" stroke="#f1e3c4" strokeWidth="1.2" opacity="0.38" fill="none" />
        <circle cx="140" cy="226" r="2.3" fill="#c7a15a" />
        <path d="M100 271c7 2 14 2 21 1M159 272c7 1 14 1 21-1" stroke="#c7a15a" strokeWidth="1.4" fill="none" opacity="0.6" />
      </motion.g>

      <motion.g style={{ opacity: jacket, x: jacketX, y: jacketY, scale: jacketScale, transformOrigin: '140px 220px' }}>
        <path d="M120 126 90 142c-10 38-11 79-8 115l11 60h31l9-111-1-55Z" fill={`url(#${id}-jacket)`} />
        <path d="M160 126 190 142c10 38 11 79 8 115l-11 60h-31l-9-111 1-55Z" fill={`url(#${id}-jacket)`} />
        <path d="M120 126c8 5 32 5 40 0l10 11-13 60-11-43-6 118-12-1-9-58c-3-31 0-62 1-87Z" fill="#8b5b8c" />
        <path d="M160 126c-4 3-12 4-20 5l4 143 10 1 10-67 8-71Z" fill="#6a446c" />
        <path d="M117 130 98 145c-5 28-5 58-3 86M163 130l19 15c5 28 5 58 3 86" stroke="#c3a4c5" strokeWidth="1.2" opacity="0.5" fill="none" />
        <path d="M90 205c18 8 30 10 42 10M190 205c-18 8-30 10-42 10" stroke="#f1e3c4" strokeWidth="1.2" opacity="0.25" fill="none" />
        <circle cx="149" cy="192" r="2.5" fill="#c7a15a" />
        <circle cx="149" cy="216" r="2.5" fill="#c7a15a" />
        <circle cx="149" cy="240" r="2.5" fill="#c7a15a" />
        <path d="M92 298c15 6 29 8 39 8M188 298c-15 6-29 8-39 8" stroke="#c7a15a" strokeWidth="1.1" opacity="0.35" fill="none" />
      </motion.g>

      <motion.g style={{ opacity: accessories, x: accessoriesX, y: accessoriesY, scale: accessoriesScale, transformOrigin: '140px 150px' }}>
        <path d="M115 126c8 9 18 14 25 14s17-5 25-14l11 6c-6 14-18 24-36 24s-30-10-36-24Z" fill="#f8efd9" />
        <path d="M151 145c12 7 17 22 16 40-1 15-7 28-18 38l-13-6c12-15 17-31 15-47Z" fill="#c7a15a" opacity="0.9" />
        <path d="M119 137c-5 12 0 23 11 27l4-8c-7-4-9-11-7-18Z" fill="#b7d0cc" />
        <path d="M139 328c9 7 16 16 19 28l-26 2 7-30Z" fill="#774d78" opacity="0.9" />
        <rect x="196" y="286" width="40" height="52" rx="12" fill="#774d78" />
        <path d="M204 286v-10c0-11 7-18 12-18s12 7 12 18v10" fill="none" stroke="#c7a15a" strokeWidth="3" />
        <rect x="201" y="294" width="30" height="5" rx="2.5" fill="#c7a15a" opacity="0.85" />
        <circle cx="216" cy="311" r="3.5" fill="#c7a15a" />
        <path d="M216 311v15" stroke="#c7a15a" strokeWidth="2" strokeLinecap="round" />
        <path d="M142 232c22 5 44 3 64-4" stroke="#c7a15a" strokeWidth="2.2" fill="none" opacity="0.8" />
        <path d="M205 232c4 2 7 1 8-3" stroke="#c7a15a" strokeWidth="2.2" fill="none" />
      </motion.g>
    </svg>
  );
}
