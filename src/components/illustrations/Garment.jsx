import { useId } from 'react';

const GARMENTS = {
  jacket: {
    main: '#774d78',
    shade: '#5b395d',
    detail: '#af8eb1',
    light: '#b7d0cc',
    trim: '#c7a15a',
  },
  shirt: {
    main: '#f8efd9',
    shade: '#e2caa1',
    detail: '#774d78',
    light: '#b7d0cc',
    trim: '#af8eb1',
  },
  pants: {
    main: '#af8eb1',
    shade: '#8d698f',
    detail: '#774d78',
    light: '#f1e3c4',
    trim: '#c7a15a',
  },
  coat: {
    main: '#b7d0cc',
    shade: '#8eb4af',
    detail: '#774d78',
    light: '#f8efd9',
    trim: '#c7a15a',
  },
};

function Hanger({ type }) {
  if (type === 'pants') {
    return (
      <g>
        <path
          d="M80 18c0-8 6-12 11-8 4 3 3 8-2 10-3 1-5 2-5 5"
          fill="none"
          stroke="#a07d42"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M80 30 44 51h72Z" fill="none" stroke="#a07d42" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M49 50v14M111 50v14" stroke="#a07d42" strokeWidth="2" strokeLinecap="round" />
        <rect x="43" y="58" width="12" height="8" rx="2" fill="#c7a15a" />
        <rect x="105" y="58" width="12" height="8" rx="2" fill="#c7a15a" />
      </g>
    );
  }

  return (
    <g>
      <path
        d="M80 18c0-8 6-12 11-8 4 3 3 8-2 10-3 1-5 2-5 5"
        fill="none"
        stroke="#a07d42"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M80 30 44 51h72Z" fill="none" stroke="#a07d42" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M45 51c-3 5 1 9 7 6M115 51c3 5-1 9-7 6" fill="none" stroke="#a07d42" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function Garment({ type = 'jacket', className = '' }) {
  const id = useId().replace(/:/g, '');
  const c = GARMENTS[type] ?? GARMENTS.jacket;

  return (
    <svg viewBox="0 0 160 220" className={className} role="img" aria-label={`Prenda: ${type}`}>
      <defs>
        <linearGradient id={`${id}-main`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.main} />
          <stop offset="100%" stopColor={c.shade} />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <Hanger type={type} />

      {type === 'jacket' && (
        <g>
          <path d="M57 54 35 68 23 158l21 6 18-82Z" fill={c.shade} />
          <path d="M103 54 125 68l12 90-21 6-18-82Z" fill={c.shade} />
          <path d="M58 51c14-7 30-7 44 0l9 137H86l-6-83-6 83H49Z" fill={`url(#${id}-main)`} />
          <path d="M70 49 80 86l10-37 9 18-19 35-19-35Z" fill={c.detail} />
          <path d="M80 86v56" stroke={c.shade} strokeWidth="1.6" opacity="0.6" />
          <path d="M61 132h13M86 132h13" stroke={c.detail} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <circle cx="80" cy="108" r="2.4" fill={c.trim} />
          <circle cx="80" cy="126" r="2.4" fill={c.trim} />
          <circle cx="80" cy="146" r="2.4" fill={c.trim} />
          <path d="M58 51c14-7 30-7 44 0l4 11c-16-8-35-8-52 0Z" fill={c.detail} />
          <path d="M65 62c4 42 4 90 0 126M95 62c-4 42-4 90 0 126" stroke={c.light} strokeWidth="1" opacity="0.25" fill="none" />
          <path d="M53 58c-3 32-10 69-18 101l12 4c10-38 14-72 16-104Z" fill={`url(#${id}-sheen)`} opacity="0.55" />
        </g>
      )}

      {type === 'shirt' && (
        <g>
          <path d="M58 53 40 65l-9 85 20 4 12-63Z" fill={`url(#${id}-main)`} />
          <path d="M102 53l18 12 9 85-20 4-12-63Z" fill={c.main} />
          <path d="M57 52c15-8 31-8 46 0l8 132H87l-7-52-7 52H49Z" fill={`url(#${id}-main)`} />
          <path d="M70 49 80 75l10-26 13 13-23 27-23-27Z" fill={c.detail} opacity="0.9" />
          <path d="M63 49 80 75 57 63Z" fill={c.shade} opacity="0.6" />
          <path d="M97 49 80 75l23-12Z" fill={c.shade} opacity="0.6" />
          <path d="M80 75v107" stroke={c.shade} strokeWidth="1.4" opacity="0.5" />
          <circle cx="80" cy="92" r="2" fill={c.detail} />
          <circle cx="80" cy="108" r="2" fill={c.detail} />
          <circle cx="80" cy="124" r="2" fill={c.detail} />
          <circle cx="80" cy="140" r="2" fill={c.detail} />
          <circle cx="80" cy="156" r="2" fill={c.detail} />
          <rect x="50" y="137" width="10" height="12" rx="2" fill={c.light} opacity="0.8" />
          <path d="M56 52c15-8 33-8 48 0l3 8c-18-7-37-7-54 0Z" fill={c.light} opacity="0.8" />
          <path d="M55 62c-2 34-6 69-11 97" stroke={c.light} strokeWidth="2" opacity="0.45" fill="none" />
        </g>
      )}

      {type === 'pants' && (
        <g>
          <path d="M55 63h50l9 26-9 102H86l-6-83-6 83H46l9-102Z" fill={`url(#${id}-main)`} />
          <path d="M55 63h50l5 14H50Z" fill={c.detail} />
          <path d="M80 78v30" stroke={c.shade} strokeWidth="2" opacity="0.7" />
          <path d="M49 79c-2 38-4 76-5 111M111 79c2 38 4 76 5 111" stroke={c.light} strokeWidth="1.2" opacity="0.4" fill="none" />
          <path d="M60 91h10M91 91h10" stroke={c.light} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M80 108c0 22 0 45-1 67M80 108c0 22 0 45 1 67" stroke={c.shade} strokeWidth="1" opacity="0.45" />
          <path d="M53 63c0-4 4-6 8-5l8 4-5 13-9-2Z" fill={c.detail} />
          <circle cx="80" cy="70" r="2" fill={c.trim} />
        </g>
      )}

      {type === 'coat' && (
        <g>
          <path d="M55 53 31 68 19 178l22 8 18-97Z" fill={c.shade} />
          <path d="M105 53l24 15 12 110-22 8-18-97Z" fill={c.shade} />
          <path d="M56 51c15-8 33-8 48 0l12 151H49Z" fill={`url(#${id}-main)`} />
          <path d="M68 49 80 83l12-34 12 19-24 39-24-39Z" fill={c.light} opacity="0.95" />
          <path d="M80 83v99" stroke={c.detail} strokeWidth="1.4" opacity="0.4" />
          <rect x="49" y="126" width="62" height="12" rx="4" fill={c.detail} />
          <rect x="74" y="123" width="12" height="18" rx="2" fill={c.trim} />
          <circle cx="80" cy="100" r="2.2" fill={c.trim} />
          <circle cx="80" cy="113" r="2.2" fill={c.trim} />
          <path d="M56 149c-2 18-3 36-4 53M104 149c2 18 3 36 4 53" stroke={c.light} strokeWidth="1.3" opacity="0.45" fill="none" />
          <path d="M64 53c4 22 5 46 4 73M96 53c-4 22-5 46-4 73" stroke={c.light} strokeWidth="1" opacity="0.3" fill="none" />
          <rect x="54" y="170" width="15" height="15" rx="2" fill={c.detail} opacity="0.65" />
          <rect x="91" y="170" width="15" height="15" rx="2" fill={c.detail} opacity="0.65" />
        </g>
      )}
    </svg>
  );
}
