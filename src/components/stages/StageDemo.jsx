import { useEffect, useRef, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { ArrowUp, Clapperboard, ExternalLink, Github, Play, Sparkles } from 'lucide-react';
import TeamAvatar from '../illustrations/TeamAvatar';
import { PROJECT_LINKS, REPOS, TECH_STACK } from '../../data/content';

function ActionButton({ href, children, variant = 'solid', icon: Icon, onClick }) {
  const solid = variant === 'solid';

  return (
    <motion.a
      href={href || '#'}
      target={href ? '_blank' : undefined}
      rel={href ? 'noreferrer noopener' : undefined}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-shadow sm:px-5 sm:py-3 sm:text-[11px] ${
        solid
          ? 'bg-plum text-cream shadow-[0_14px_30px_-14px_rgba(81,48,82,0.8)] hover:bg-plum-deep'
          : 'border border-plum/25 bg-cream/30 text-plum backdrop-blur-md hover:border-plum/45 hover:bg-cream/55'
      }`}
    >
      <Icon className={`h-3.5 w-3.5 ${solid ? 'text-mint' : 'text-plum/60'}`} />
      {children}
      <ExternalLink className={`h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${solid ? 'text-cream/35' : 'text-plum/30'}`} />
    </motion.a>
  );
}

export default function StageDemo({ progress, active }) {
  const [toast, setToast] = useState(false);
  const timer = useRef(null);

  const reveal = useTransform(progress, [0.902, 0.947], [0, 1]);
  const scale = useTransform(progress, [0.902, 0.947], [0.94, 1]);
  const y = useTransform(progress, [0.902, 0.947], [22, 0]);
  const frameGlow = useTransform(progress, [0.92, 0.97], [0.15, 0.75]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handlePendingLink = (event) => {
    event.preventDefault();
    setToast(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(false), 2800);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      className={`absolute inset-0 z-20 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
      style={{ opacity: reveal, y, scale }}
    >
      <div className="relative mx-auto flex h-full max-w-6xl items-center justify-center px-2 pb-12 pt-12 sm:px-6 sm:pb-8 sm:pt-14">
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,248,232,0.95),rgba(183,208,204,0.3)_48%,transparent_72%)] blur-2xl"
          style={{ opacity: frameGlow }}
        />

        <div className="relative h-[min(82vh,760px)] w-full max-w-[900px]">
          <div className="absolute inset-0 rounded-[180px_180px_30px_30px] bg-gradient-to-br from-[#e9d49c] via-[#b58a47] to-[#7a5528] p-[3px] shadow-[0_45px_100px_-38px_rgba(81,48,82,0.55)] sm:rounded-[240px_240px_38px_38px]">
            <div className="h-full w-full rounded-[177px_177px_27px_27px] border border-plum/50 bg-plum/85 p-[3px] sm:rounded-[237px_237px_35px_35px]">
              <div className="relative h-full w-full overflow-hidden rounded-[174px_174px_24px_24px] bg-gradient-to-br from-[#fdf6e6] via-[#f5e9ce] to-[#ead7b5] sm:rounded-[234px_234px_32px_32px]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.9),transparent_30%),radial-gradient(circle_at_72%_40%,rgba(183,208,204,0.2),transparent_38%)]" />
                <div className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/35 to-transparent" />

                <div className="relative flex h-full flex-col items-center px-4 pb-3 pt-12 sm:px-10 sm:pb-5 sm:pt-16 lg:px-14">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="h-px w-7 bg-gold/50" />
                      <p className="eyebrow text-plum/45">06 · Demo & Cierre</p>
                      <span className="h-px w-7 bg-gold/50" />
                    </div>
                    <h2 className="mt-2 font-display text-[clamp(1.8rem,4.1vw,3.6rem)] font-medium leading-[0.93] tracking-[-0.025em] text-plum">
                      El armario está <em className="text-mauve">listo.</em>
                    </h2>
                    <p className="mx-auto mt-1.5 hidden max-w-lg text-[10px] leading-relaxed text-plum/55 sm:block sm:text-[11.5px]">
                      Explora PinWand en vivo, conoce el despliegue y vuelve a abrir el clóset cuando quieras.
                    </p>
                  </div>

                  <div className="mt-3 grid w-full flex-1 min-h-0 grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-[1.1fr_0.9fr] sm:gap-3">
                    <div className="flex flex-col justify-center gap-2.5 rounded-[20px] border border-white/65 bg-white/45 p-3 shadow-[0_18px_42px_-30px_rgba(81,48,82,0.45)] backdrop-blur-xl sm:rounded-[24px] sm:p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <ActionButton
                          href={PROJECT_LINKS.demo}
                          onClick={PROJECT_LINKS.demo ? undefined : handlePendingLink}
                          icon={Play}
                          variant="solid"
                        >
                          Demo en vivo
                        </ActionButton>
                        <ActionButton
                          href={PROJECT_LINKS.video}
                          onClick={PROJECT_LINKS.video ? undefined : handlePendingLink}
                          icon={Clapperboard}
                          variant="outline"
                        >
                          Video
                        </ActionButton>
                      </div>

                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-plum/35">Stack desplegado</p>
                      <div className="flex flex-wrap gap-1">
                        {TECH_STACK.map((tech) => (
                          <span key={tech} className="rounded-full border border-plum/10 bg-cream/55 px-2 py-1 text-[7px] font-bold uppercase tracking-[0.1em] text-plum/55">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="hidden flex-col rounded-[24px] border border-plum/12 bg-plum-deep p-4 text-cream shadow-card sm:flex">
                      <div className="flex items-center justify-between">
                        <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-cream/40">Repositorios</p>
                        <Github className="h-3.5 w-3.5 text-mint/60" />
                      </div>
                      <div className="mt-2 flex-1 space-y-1.5 overflow-hidden">
                        {REPOS.map((repo) => (
                          <div key={repo.name} className="rounded-xl border border-white/10 bg-white/[0.055] px-2.5 py-1.5">
                            <p className="truncate font-mono text-[9px] font-semibold text-cream/80">{repo.name}</p>
                            <p className="mt-0.5 truncate text-[7px] uppercase tracking-[0.1em] text-cream/35">{repo.area}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-2">
                        <div className="h-7 w-7 overflow-hidden rounded-full bg-mint/20">
                          <TeamAvatar person="pablito" className="h-full w-full translate-y-0.5" />
                        </div>
                        <p className="text-[7.5px] leading-tight text-cream/45">CI/CD listo para cada push.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex w-full items-center justify-between gap-2 sm:mt-4">
                    <div className="hidden items-center gap-1.5 text-plum/35 sm:flex">
                      <Sparkles className="h-3 w-3 text-gold" />
                      <p className="text-[7px] font-bold uppercase tracking-[0.2em]">Cloud Computing · Proyecto Final</p>
                    </div>
                    <button
                      type="button"
                      onClick={scrollTop}
                      className="group inline-flex items-center gap-2 rounded-full border border-plum/25 bg-cream/55 px-3.5 py-2 text-[8px] font-bold uppercase tracking-[0.16em] text-plum backdrop-blur-md transition-colors hover:border-plum/45 hover:bg-cream/80 sm:text-[9px]"
                    >
                      <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                      Volver a cerrar el armario
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-2 top-[22%] hidden h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cream/70 shadow-[0_0_30px_rgba(227,201,141,0.5)] backdrop-blur-md sm:flex">
            <Sparkles className="h-5 w-5 text-gold" />
          </div>
          <div className="absolute -right-2 top-[36%] hidden h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-cream/60 backdrop-blur-md sm:flex">
            <span className="h-2 w-2 rounded-full bg-mint" />
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: toast ? 1 : 0, y: toast ? 0 : 8 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute bottom-2 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/60 bg-plum-deep/90 px-4 py-2 text-[9px] font-semibold text-cream shadow-card backdrop-blur-xl"
        >
          Conecta la URL en <span className="font-mono text-mint">PROJECT_LINKS</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
