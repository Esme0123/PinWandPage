import { motion, useTransform } from 'framer-motion';

const PARTICLES = [
  { left: '12%', top: '24%', size: 4, delay: '0s' },
  { left: '21%', top: '62%', size: 2, delay: '1.1s' },
  { left: '34%', top: '18%', size: 3, delay: '2.2s' },
  { left: '45%', top: '72%', size: 2, delay: '0.7s' },
  { left: '58%', top: '30%', size: 4, delay: '1.8s' },
  { left: '68%', top: '66%', size: 3, delay: '2.8s' },
  { left: '78%', top: '21%', size: 2, delay: '0.4s' },
  { left: '89%', top: '54%', size: 3, delay: '1.4s' },
  { left: '8%', top: '45%', size: 2, delay: '2.4s' },
  { left: '93%', top: '34%', size: 2, delay: '3.1s' },
];

export default function SceneBackdrop({ progress }) {
  const drift = useTransform(progress, [0, 1], [0, -42]);
  const scale = useTransform(progress, [0, 1], [1.02, 1.08]);
  const glow = useTransform(progress, [0, 0.2, 0.5, 1], [0.35, 0.55, 0.42, 0.5]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-cream">
      <motion.div className="absolute inset-[-4%]" style={{ y: drift, scale }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,#fff8e8_0%,#f6eacd_36%,#eddbb8_68%,#e3cba4_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-[#694269]/20 via-[#f1e3c4]/0 to-transparent" />

        <div className="absolute left-[7%] right-[7%] top-[4%] h-[88%] rounded-t-[48%] border border-plum/10 bg-cream-soft/25" />
        <div className="absolute left-[10%] right-[10%] top-[7%] h-[82%] rounded-t-[48%] border border-white/30" />

        <div className="absolute inset-y-0 left-0 w-[13%] border-r border-plum/10 bg-gradient-to-r from-plum/10 via-[#e5cfab]/25 to-transparent">
          <div className="absolute left-[18%] top-[16%] h-[64%] w-px bg-plum/15" />
          <div className="absolute left-[36%] top-[16%] h-[64%] w-px bg-plum/10" />
        </div>
        <div className="absolute inset-y-0 right-0 w-[13%] border-l border-plum/10 bg-gradient-to-l from-plum/10 via-[#e5cfab]/25 to-transparent">
          <div className="absolute right-[18%] top-[16%] h-[64%] w-px bg-plum/15" />
          <div className="absolute right-[36%] top-[16%] h-[64%] w-px bg-plum/10" />
        </div>

        <div className="absolute left-1/2 top-[8%] h-[10%] w-[54%] -translate-x-1/2 rounded-b-[28px] border-x border-b border-plum/15 bg-gradient-to-b from-[#d8c09b]/50 to-transparent" />
        <div className="absolute left-1/2 top-[7.4%] h-2 w-[58%] -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="absolute left-[16%] right-[16%] top-[23%] flex items-center justify-between">
          <div className="h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(255,248,232,0.85),transparent_68%)] blur-sm" />
          <div className="h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(255,248,232,0.85),transparent_68%)] blur-sm" />
        </div>
        <div className="absolute left-1/2 top-[20%] h-24 w-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(183,208,204,0.3),transparent_68%)] blur-xl" />

        <div className="absolute left-[17%] right-[17%] top-[43%] h-px bg-gradient-to-r from-transparent via-plum/20 to-transparent">
          <div className="absolute left-[8%] top-0 h-5 w-5 -translate-y-1/2 rounded-full border border-plum/25 bg-cream/40" />
          <div className="absolute left-[28%] top-0 h-5 w-5 -translate-y-1/2 rounded-full border border-plum/25 bg-cream/40" />
          <div className="absolute left-[50%] top-0 h-5 w-5 -translate-y-1/2 rounded-full border border-plum/25 bg-cream/40" />
          <div className="absolute left-[72%] top-0 h-5 w-5 -translate-y-1/2 rounded-full border border-plum/25 bg-cream/40" />
          <div className="absolute left-[92%] top-0 h-5 w-5 -translate-y-1/2 rounded-full border border-plum/25 bg-cream/40" />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-b from-[#d8bf98]/55 via-[#c9aa7f]/80 to-[#b9966c]" />
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26%] w-full opacity-30">
          <path d="M0 34h1440M0 110h1440M0 210h1440" stroke="#774d78" strokeWidth="1" />
          <path d="M300 0 120 260M540 0 360 260M780 0 600 260M1020 0 840 260M1260 0 1080 260M1500 0 1320 260" stroke="#774d78" strokeWidth="1" />
        </svg>

        <div className="absolute left-[5%] top-[32%] h-36 w-24 rounded-t-full border border-plum/10 bg-gradient-to-b from-cream-soft/30 to-transparent" />
        <div className="absolute right-[5%] top-[32%] h-36 w-24 rounded-t-full border border-plum/10 bg-gradient-to-b from-cream-soft/30 to-transparent" />
      </motion.div>

      <motion.div
        className="absolute left-[18%] top-[14%] h-72 w-72 rounded-full bg-mint/20 blur-3xl"
        style={{ opacity: glow }}
      />
      <motion.div
        className="absolute right-[12%] top-[26%] h-80 w-80 rounded-full bg-mauve/20 blur-3xl"
        style={{ opacity: glow }}
      />

      <div className="absolute inset-0">
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-gold-soft/70 animate-float"
            style={{
              left: p.left,
              top: p.top,
              height: p.size,
              width: p.size,
              animationDelay: p.delay,
              animationDuration: `${5 + (index % 4)}s`,
              boxShadow: '0 0 12px rgba(227,201,141,0.7)',
            }}
          />
        ))}
      </div>

      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(81,48,82,0.16)_100%)]" />
    </div>
  );
}
