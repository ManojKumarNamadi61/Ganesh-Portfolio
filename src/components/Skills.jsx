import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);
  const skillCategories = portfolioData.skills;

  const handleScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const center = container.scrollLeft + container.offsetWidth / 2;

    let activeIdx = 0;
    let minDiff = Infinity;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, {
          scale: i === activeIdx ? 1 : 0.9,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });

    bgRefs.current.forEach((bg, i) => {
      if (bg) gsap.to(bg, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: 'auto' });
    });

    textRefs.current.forEach((txt, i) => {
      if (txt) gsap.to(txt, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: 'auto' });
    });
  };

  useLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;

            const radius = 1800;
            const angleSpread = 18;

            const angle = offset * angleSpread;
            const rad = (angle * Math.PI) / 180;

            const x = Math.sin(rad) * radius;
            const y = radius - Math.cos(rad) * radius;
            const z = -Math.abs(offset) * 50;

            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const rotateZ = angle;

            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x,
              y,
              z,
              scale,
              rotationZ: rotateZ,
              rotationY: 0,
              opacity,
              zIndex,
            });
          });

          bgRefs.current.forEach((bg, i) => {
            if (!bg) return;
            const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
            gsap.set(bg, { opacity: itemOpacity });

            if (textRefs.current[i]) {
              gsap.set(textRefs.current[i], { opacity: itemOpacity });
            }
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=450%',
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (skillCategories.length - 1);
            updateCards(p);
          },
        });
      });

      mm.add('(max-width: 768px)', () => {
        cardsRef.current.forEach((card, i) => {
          if (card) {
            gsap.set(card, { clearProps: 'x,y,z,rotation,scale,opacity,position' });
            gsap.set(card, { scale: i === 0 ? 1 : 0.9 });
          }
        });

        bgRefs.current.forEach((bg, i) => {
          if (bg) gsap.set(bg, { clearProps: 'all', opacity: i === 0 ? 1 : 0 });
        });

        textRefs.current.forEach((txt, i) => {
          if (txt) gsap.set(txt, { clearProps: 'all', opacity: i === 0 ? 1 : 0 });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [skillCategories.length]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Technical Skills"
      className="relative w-full min-h-screen bg-[#090e1c] text-white overflow-hidden flex flex-col items-center justify-center md:[perspective:1000px] py-16 md:py-0"
    >
      {/* Dynamic Deep Navy Background Vignettes */}
      {skillCategories.map((_, i) => (
        <div
          key={i}
          ref={(el) => (bgRefs.current[i] = el)}
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none opacity-0 bg-gradient-to-tr from-[#060913] via-[#0c1b2e] to-[#060913]"
        />
      ))}

      {/* Massive Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none" aria-hidden="true">
        {skillCategories.map((_, i) => (
          <span
            key={`text-${i}`}
            ref={(el) => (textRefs.current[i] = el)}
            className="absolute text-[22vw] md:text-[18vw] font-black uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{
              WebkitTextStroke: `2px ${i % 2 === 0 ? 'rgba(20,184,166,0.32)' : 'rgba(255,255,255,0.14)'}`,
              opacity: 0,
            }}
          >
            SKILLS
          </span>
        ))}
      </div>

      {/* Section Title Strip */}
      <div className="relative md:absolute md:top-20 z-20 text-center px-6 mb-6 md:mb-0 pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-teal-400 font-bold">
          TECHNICAL SKILLS // SCROLL TO EXPLORE
        </span>
      </div>

      {/* Carousel Container */}
      <div
        className="relative w-full h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-[10vw] md:px-0 gap-4 md:gap-0 touch-pan-x"
        onScroll={handleScroll}
      >
        {skillCategories.map((category, i) => (
          <div
            key={category.title}
            ref={(el) => (cardsRef.current[i] = el)}
            className="md:absolute relative shrink-0 snap-center w-[82vw] sm:w-[360px] md:w-[440px] min-h-[440px] md:h-[520px] rounded-[32px] p-8 md:p-10 bg-[#0f172a]/95 backdrop-blur-2xl border border-white/15 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] hover:border-teal-400/80 transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" aria-hidden="true" />

            <div className="flex items-center justify-between relative z-10">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-teal-300 bg-teal-500/10 px-3 py-1 rounded border border-teal-500/25">
                {category.tag}
              </span>
              <span className="text-xs font-mono text-white/40">
                [ 0{i + 1} / 0{skillCategories.length} ]
              </span>
            </div>

            <div className="space-y-4 relative z-10 my-auto py-4">
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight group-hover:text-teal-300 transition-colors duration-300">
                {category.title}
              </h2>
              <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
                {category.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10 relative z-10">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono text-white/85 bg-white/5 border border-white/10 px-3 py-1 rounded group-hover:border-teal-400/35 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-teal-400 group-hover:shadow-[0_0_15px_#14b8a6] transition-all" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;