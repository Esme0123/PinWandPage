import { useId } from 'react';

const STYLES = {
  esmeralda: {
    skin: '#e6b28b',
    skinShade: '#d99a72',
    hair: '#3b252c',
    hairLight: '#573441',
    top: '#b7d0cc',
    topShade: '#96b9b4',
    collar: '#f8efd9',
    eye: '#412b35',
    lip: '#b4676f',
    blush: '#df8f89',
    accessory: 'earrings',
  },
  mau: {
    skin: '#c98d68',
    skinShade: '#b97b58',
    hair: '#2f252e',
    hairLight: '#4b3746',
    top: '#af8eb1',
    topShade: '#927097',
    collar: '#f1e3c4',
    eye: '#35283b',
    lip: '#a45c66',
    blush: '#c77c79',
    accessory: 'hoops',
  },
  pablito: {
    skin: '#dca27c',
    skinShade: '#c98c66',
    hair: '#563a2e',
    hairLight: '#705044',
    top: '#774d78',
    topShade: '#5f3b61',
    collar: '#b7d0cc',
    eye: '#38262f',
    lip: '#a86168',
    blush: '#d48780',
    accessory: 'glasses',
  },
};

export default function TeamAvatar({ person = 'esmeralda', className = '', breathing = false }) {
  const id = useId().replace(/:/g, '');
  const s = STYLES[person] ?? STYLES.esmeralda;
  const isEsmeralda = person === 'esmeralda';
  const isMau = person === 'mau';
  const isPablito = person === 'pablito';

  return (
    <svg
      viewBox="0 0 160 182"
      role="img"
      aria-label={`Avatar de ${person}`}
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={s.skin} />
          <stop offset="100%" stopColor={s.skinShade} />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={s.top} />
          <stop offset="100%" stopColor={s.topShade} />
        </linearGradient>
        <radialGradient id={`${id}-cheek`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={s.blush} stopOpacity="0.75" />
          <stop offset="100%" stopColor={s.blush} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <ellipse cx="80" cy="174" rx="45" ry="7" fill="#513052" opacity="0.11" />

      {isEsmeralda && (
        <g fill={s.hair}>
          <circle cx="38" cy="51" r="19" />
          <circle cx="51" cy="34" r="19" />
          <circle cx="73" cy="28" r="19" />
          <circle cx="96" cy="29" r="18" />
          <circle cx="116" cy="40" r="18" />
          <circle cx="128" cy="63" r="17" />
          <circle cx="126" cy="92" r="15" />
          <circle cx="31" cy="86" r="15" />
          <circle cx="35" cy="112" r="12" />
          <circle cx="126" cy="119" r="11" />
        </g>
      )}

      {isMau && (
        <g fill={s.hair}>
          <path d="M34 63c0-29 19-48 46-48s46 19 46 48v35c0 22-10 38-24 47l-10-25H68L58 145C44 136 34 120 34 98Z" />
          <path d="M44 130c-6 13-4 28 6 37 9-6 13-16 12-28Z" fill={s.hairLight} opacity="0.7" />
          <path d="M116 130c6 13 4 28-6 37-9-6-13-16-12-28Z" fill={s.hairLight} opacity="0.7" />
        </g>
      )}

      {isPablito && (
        <g fill={s.hair}>
          <path d="M38 74c0-31 17-50 42-50s42 19 42 50v11c-8-10-15-17-26-20-12 9-31 14-46 9-4 11-8 18-12 24Z" />
          <path d="M119 65c-9-6-17-13-22-25 3 11 1 19-4 28 11-1 19-1 26-3Z" fill={s.hairLight} />
        </g>
      )}

      <circle cx="42" cy="86" r="9" fill={s.skinShade} />
      <circle cx="118" cy="86" r="9" fill={s.skinShade} />

      <path
        d="M45 71c0-24 15-40 35-40s35 16 35 40v14c0 25-15 42-35 42S45 110 45 85Z"
        fill={`url(#${id}-skin)`}
      />

      {isEsmeralda && (
        <g fill={s.hair}>
          <circle cx="51" cy="48" r="12" />
          <circle cx="66" cy="40" r="12" />
          <circle cx="84" cy="38" r="12" />
          <circle cx="102" cy="43" r="12" />
          <circle cx="115" cy="54" r="11" />
          <path d="M46 69c8-15 18-22 40-23 18 0 26 7 32 16-15-3-24 4-38 3-13-1-23-3-34 4Z" />
        </g>
      )}

      {isMau && (
        <g fill={s.hair}>
          <path d="M46 68c1-15 11-30 22-34 8 10 20 13 45 9 2 10 0 21-3 32-14-8-28-11-42-3-8 5-15 3-22-4Z" />
          <path d="M55 48c7-11 17-18 30-20-13 9-20 18-24 28Z" fill={s.hairLight} />
        </g>
      )}

      <g>
        <ellipse cx="63" cy="86" rx="3.2" ry="4" fill={s.eye} />
        <ellipse cx="97" cy="86" rx="3.2" ry="4" fill={s.eye} />
        <circle cx="64" cy="84.6" r="1" fill="#fff" />
        <circle cx="98" cy="84.6" r="1" fill="#fff" />
        <path d="M57 77c3-2 8-2 11 0" fill="none" stroke={s.hair} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M92 77c3-2 8-2 11 0" fill="none" stroke={s.hair} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M79 88c0 3 1 4 2 4" fill="none" stroke={s.skinShade} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M73 102c5 4 10 4 14 0" fill="none" stroke={s.lip} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="53" cy="96" rx="9" ry="6" fill={`url(#${id}-cheek)`} />
        <ellipse cx="107" cy="96" rx="9" ry="6" fill={`url(#${id}-cheek)`} />
      </g>

      {isEsmeralda && (
        <g>
          <circle cx="41" cy="101" r="3.3" fill="#c7a15a" />
          <path d="M41 104v8" stroke="#c7a15a" strokeWidth="2" strokeLinecap="round" />
          <circle cx="41" cy="114" r="2.3" fill="#b7d0cc" />
        </g>
      )}

      {isMau && (
        <g fill="none" stroke="#c7a15a" strokeWidth="2.5">
          <circle cx="41" cy="101" r="5" />
          <circle cx="119" cy="101" r="5" />
        </g>
      )}

      {isPablito && (
        <g fill="none" stroke="#774d78" strokeWidth="2.1">
          <rect x="54" y="80" width="21" height="13" rx="6" />
          <rect x="85" y="80" width="21" height="13" rx="6" />
          <path d="M75 85c4-1 6-1 10 0" />
          <path d="M54 84l-7-2M106 84l7-2" strokeLinecap="round" />
        </g>
      )}

      <path d="M68 115v19c7 6 17 6 24 0v-19Z" fill={s.skinShade} />
      <path d="M20 181c2-32 23-48 60-48s58 16 60 48Z" fill={`url(#${id}-top)`} />

      {isEsmeralda && (
        <g>
          <path d="M55 145c8-7 17-8 25-3 8-5 17-4 25 3-4 11-13 15-25 15s-21-4-25-15Z" fill={s.collar} />
          <path d="M80 145v12" stroke="#96b9b4" strokeWidth="1.5" />
          <circle cx="80" cy="154" r="2.4" fill="#774d78" />
          <path d="M31 165c8 7 16 10 26 11M129 165c-8 7-16 10-26 11" stroke="#f1e3c4" strokeWidth="2" opacity="0.5" fill="none" />
        </g>
      )}

      {isMau && (
        <g>
          <path d="M57 146l23 15 23-15 8 35H49Z" fill={s.collar} />
          <path d="M80 161v20" stroke="#927097" strokeWidth="2" />
          <path d="M36 181c2-17 11-26 21-30l5 30M124 181c-2-17-11-26-21-30l-5 30" fill={s.topShade} opacity="0.7" />
          <circle cx="80" cy="171" r="2.4" fill="#774d78" />
        </g>
      )}

      {isPablito && (
        <g>
          <path d="M60 145l20 14 20-14 8 36H52Z" fill={s.collar} />
          <path d="M80 159v22" stroke="#96b9b4" strokeWidth="2" />
          <path d="M59 146l21 20 21-20" fill="none" stroke="#f1e3c4" strokeWidth="1.5" opacity="0.65" />
          <rect x="106" y="160" width="17" height="10" rx="2" fill="#b7d0cc" opacity="0.7" />
          <path d="M109 165h11" stroke="#774d78" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      <g opacity="0.5" filter={`url(#${id}-soft)`}>
        <circle cx="80" cy="82" r="48" fill="none" stroke="#f1e3c4" strokeWidth="8" />
      </g>
    </svg>
  );
}
