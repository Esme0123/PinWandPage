import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import SceneBackdrop from './components/SceneBackdrop';
import StageTitle from './components/stages/StageTitle';
import StageProblem from './components/stages/StageProblem';
import StageSolution from './components/stages/StageSolution';
import StageArchitecture from './components/stages/StageArchitecture';
import StageCosts from './components/stages/StageCosts';
import StageDemo from './components/stages/StageDemo';
import ProgressChrome from './components/ui/ProgressChrome';
import SectionNav from './components/ui/SectionNav';

const SECTION_STARTS = [0, 0.15, 0.35, 0.55, 0.75, 0.9];
const SECTION_TARGETS = [0, 0.18, 0.39, 0.59, 0.79, 0.955];

function getActiveSection(progress) {
  let active = 0;
  SECTION_STARTS.forEach((start, index) => {
    if (progress >= start) active = index;
  });
  return active;
}

export default function App() {
  const scrollRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPercent(Math.round(latest * 100));
    const nextActive = getActiveSection(latest);
    setActiveSection((current) => (current === nextActive ? current : nextActive));
  });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const handleNavigate = (index) => {
    const node = scrollRef.current;
    if (!node) return;
    const scrollable = node.offsetHeight - window.innerHeight;
    const top = node.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + scrollable * SECTION_TARGETS[index],
      behavior: 'smooth',
    });
  };

  return (
    <div ref={scrollRef} className="relative h-[600vh] w-full bg-cream">
      <section className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden" aria-label="PinWand — Outfit Planner">
        <SceneBackdrop progress={scrollYProgress} />

        <StageProblem progress={scrollYProgress} />
        <StageSolution progress={scrollYProgress} />
        <StageArchitecture progress={scrollYProgress} />
        <StageCosts progress={scrollYProgress} />
        <StageDemo progress={scrollYProgress} active={activeSection === 5} />

        <StageTitle progress={scrollYProgress} />

        <ProgressChrome progress={scrollYProgress} percent={percent} activeSection={activeSection} />
        <SectionNav activeSection={activeSection} onNavigate={handleNavigate} />

        <div className="pointer-events-none absolute bottom-4 left-5 z-40 hidden items-center gap-2 text-plum/30 sm:flex lg:left-10">
          <span className="h-px w-6 bg-plum/20" />
          <p className="text-[7px] font-semibold uppercase tracking-[0.24em]">Scroll to explore</p>
        </div>
      </section>
    </div>
  );
}
