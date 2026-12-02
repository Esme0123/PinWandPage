import { SECTIONS } from '../../data/content';

export default function SectionNav({ activeSection, onNavigate }) {
  return (
    <>
      <nav
        aria-label="Secciones de la presentación"
        className="pointer-events-auto absolute right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-1 rounded-2xl border border-white/60 bg-cream/35 p-2 shadow-[0_16px_40px_-26px_rgba(81,48,82,0.6)] backdrop-blur-xl lg:flex"
      >
        <p className="px-2 pb-1 pt-0.5 text-[8px] font-bold uppercase tracking-[0.24em] text-plum/35">Índice</p>
        {SECTIONS.map((section, index) => {
          const active = activeSection === index;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(index)}
              aria-current={active ? 'step' : undefined}
              className={`group flex items-center justify-end gap-2 rounded-full py-1 pl-2 pr-1 transition-colors ${
                active ? 'bg-mint/60' : 'hover:bg-white/40'
              }`}
            >
              <span
                className={`max-w-[82px] truncate text-[8px] font-semibold uppercase tracking-[0.16em] transition-all ${
                  active ? 'text-plum' : 'text-plum/40 group-hover:text-plum/70'
                }`}
              >
                {section.short}
              </span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border text-[9px] font-bold tabular-nums transition-all ${
                  active
                    ? 'border-plum bg-plum text-cream shadow-[0_0_18px_rgba(119,77,120,0.35)]'
                    : 'border-plum/15 bg-cream/30 text-plum/45 group-hover:border-plum/35'
                }`}
              >
                {index + 1}
              </span>
            </button>
          );
        })}
      </nav>

      <nav
        aria-label="Secciones de la presentación"
        className="pointer-events-auto absolute bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/60 bg-cream/60 px-2.5 py-2 shadow-card backdrop-blur-xl lg:hidden"
      >
        {SECTIONS.map((section, index) => {
          const active = activeSection === index;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(index)}
              aria-label={`Ir a ${section.label}`}
              aria-current={active ? 'step' : undefined}
              className={`flex h-5 items-center justify-center rounded-full transition-all ${
                active ? 'w-9 bg-plum text-[8px] font-bold text-cream' : 'w-5 bg-plum/10'
              }`}
            >
              {active ? String(index + 1).padStart(2, '0') : <span className="h-1 w-1 rounded-full bg-plum/40" />}
            </button>
          );
        })}
      </nav>
    </>
  );
}
