import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Expertise = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const { expertise } = portfolioData;

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;

          gsap.to(card, {
            scale: 0.92 - index * 0.025,
            y: -15 - index * 8,
            filter: 'blur(4px)',
            opacity: 0.45,
            scrollTrigger: {
              trigger: card,
              start: `top ${90 + index * 20}px`,
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }
    }, containerRef);

    const listeners = [];
    cards.forEach((card) => {
      const listener = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      };
      card.addEventListener('mousemove', listener);
      listeners.push({ card, listener });
    });

    return () => {
      ctx.revert();
      listeners.forEach(({ card, listener }) =>
        card.removeEventListener('mousemove', listener)
      );
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="expertise"
      ref={containerRef}
      className="relative w-full bg-[#060913] text-white py-20 px-6 md:px-12 overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0b1120]/85 backdrop-blur-xl border border-teal-500/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
              <span className="text-teal-400 font-bold">EPISODE 02</span>
              <span className="text-white/40">|</span>
              <span>CORE COMPETENCIES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              ENGINEERING FOCUS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400">
                TECHNICAL CAPABILITIES.
              </span>
            </h2>
          </div>
          <p className="text-white/65 text-xs md:text-sm font-light leading-relaxed max-w-xs">
            Connecting modern web interfaces, modular backend services, relational databases, and practical Generative AI workflows.
          </p>
        </div>

        <div className="relative flex flex-col gap-8 pb-16">
          {expertise.map((item, index) => (
            <div
              key={item.number}
              ref={addToRefs}
              className={`sticky w-full p-6 md:p-8 rounded-2xl bg-gradient-to-br ${item.gradient} backdrop-blur-2xl border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[220px] md:min-h-[240px] transform-gpu transition-all overflow-hidden group hover:border-teal-400/50`}
              style={{
                zIndex: index + 1,
                top: `${95 + index * 16}px`,
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{
                  background:
                    'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(20,184,166,0.16), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent z-10" aria-hidden="true" />

              <div className="flex items-center justify-between w-full mb-4 relative z-10">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-teal-300 px-2.5 py-0.5 rounded bg-teal-500/10 border border-teal-500/25">
                  {item.tag}
                </span>
                <span className="text-2xl md:text-3xl font-mono font-black text-white/20">
                  {item.number}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center my-auto relative z-10">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug group-hover:text-teal-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-xs md:text-sm text-white/75 font-light leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-teal-400 group-hover:shadow-[0_0_10px_#14b8a6] z-10 transition-all" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;