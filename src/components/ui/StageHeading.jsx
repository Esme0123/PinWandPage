export default function StageHeading({ index, eyebrow, title, highlight, subtitle, className = '', tone = 'light' }) {
  const isDark = tone === 'dark';

  return (
    <div className={`max-w-2xl ${className}`}>
      <div className={`flex items-center gap-3 ${isDark ? 'text-cream/50' : 'text-plum/50'}`}>
        <span className={`h-px w-8 ${isDark ? 'bg-cream/30' : 'bg-plum/30'}`} />
        <p className="eyebrow">
          {index} · {eyebrow}
        </p>
      </div>
      <h2
        className={`mt-3 font-display text-[clamp(2rem,4.1vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.02em] ${
          isDark ? 'text-cream-soft' : 'text-plum'
        }`}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <em className={`font-medium ${isDark ? 'text-mint' : 'text-mauve'}`}>{highlight}</em>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-3 hidden max-w-xl text-[12px] leading-relaxed sm:block sm:text-[13px] ${isDark ? 'text-cream/60' : 'text-plum/60'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
