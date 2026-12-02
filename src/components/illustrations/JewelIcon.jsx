import { useId } from 'react';

export function JewelGlyph({ type = 'necklace', glowId }) {
  return (
    <g>
      {type === 'necklace' && (
        <g>
          <path d="M-38-26C-31 4-17 20 0 32c17-12 31-28 38-58" fill="none" stroke="#c7a15a" strokeWidth="3" strokeLinecap="round" />
          {[-34, -25, -15, -5, 5, 15, 25, 34].map((x, i) => {
            const y = -24 + Math.pow(Math.abs(x) / 38, 2) * 50;
            return <circle key={i} cx={x} cy={y} r="2.4" fill="#f1e3c4" opacity="0.9" />;
          })}
          <path d="M0 27 9 38 0 55-9 38Z" fill="#b7d0cc" stroke="#f8efd9" strokeWidth="1" />
          <path d="M0 27v28M-9 38h18" stroke="#774d78" strokeWidth="0.8" opacity="0.55" />
          <circle cx="0" cy="25" r="5" fill="#774d78" />
          <circle cx="-1.5" cy="23.5" r="1.5" fill="#f1e3c4" opacity="0.8" />
        </g>
      )}

      {type === 'ring' && (
        <g>
          <circle cx="0" cy="12" r="24" fill="none" stroke="#c7a15a" strokeWidth="5" />
          <circle cx="0" cy="12" r="24" fill="none" stroke="#f1e3c4" strokeWidth="1" opacity="0.6" />
          <path d="M0-32 16-12 0 7-16-12Z" fill="#b7d0cc" stroke="#f8efd9" strokeWidth="1.3" />
          <path d="M0-32v39M-16-12H16" stroke="#774d78" strokeWidth="0.9" opacity="0.45" />
          <path d="M-10-16-2-26M10-16l-4-4" stroke="#f8efd9" strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />
        </g>
      )}

      {type === 'bracelet' && (
        <g>
          <ellipse cx="0" cy="4" rx="35" ry="23" fill="none" stroke="#c7a15a" strokeWidth="6" />
          <ellipse cx="0" cy="4" rx="35" ry="23" fill="none" stroke="#f1e3c4" strokeWidth="1.2" opacity="0.5" />
          <g fill="#b7d0cc" stroke="#774d78" strokeWidth="0.7">
            <circle cx="-22" cy="-13" r="4" />
            <circle cx="0" cy="-20" r="4" />
            <circle cx="23" cy="-12" r="4" />
            <circle cx="-33" cy="8" r="3.2" />
            <circle cx="34" cy="9" r="3.2" />
          </g>
          <path d="M0 27v9" stroke="#c7a15a" strokeWidth="2.5" />
          <circle cx="0" cy="40" r="4.5" fill="#774d78" />
          <circle cx="-1" cy="38.5" r="1.4" fill="#f1e3c4" opacity="0.8" />
        </g>
      )}

      {type === 'glasses' && (
        <g>
          <rect x="-39" y="-15" width="30" height="24" rx="10" fill="#b7d0cc" fillOpacity="0.36" stroke="#c7a15a" strokeWidth="4" />
          <rect x="9" y="-15" width="30" height="24" rx="10" fill="#b7d0cc" fillOpacity="0.36" stroke="#c7a15a" strokeWidth="4" />
          <path d="M-9-5c6-3 12-3 18 0" fill="none" stroke="#c7a15a" strokeWidth="3" strokeLinecap="round" />
          <path d="M-39-7-51-12M39-7l12-5" fill="none" stroke="#c7a15a" strokeWidth="3" strokeLinecap="round" />
          <path d="M-34-10c4-3 9-4 14-3M14-10c4-3 9-4 14-3" stroke="#f8efd9" strokeWidth="1.5" opacity="0.8" fill="none" />
          <circle cx="45" cy="23" r="2.3" fill="#774d78" />
          <circle cx="-45" cy="22" r="2.3" fill="#774d78" />
        </g>
      )}

      {glowId && (
        <circle cx="0" cy="0" r="54" fill="#b7d0cc" opacity="0.12" filter={`url(#${glowId})`} />
      )}
    </g>
  );
}

export default function JewelIcon({ type = 'necklace', className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`Joya: ${type}`}>
      <defs>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g transform="translate(50 50)">
        <JewelGlyph type={type} glowId={`${id}-glow`} />
      </g>
    </svg>
  );
}
