import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const { about } = portfolioData;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.fromTo(
          cardRefs.current,
          { y: 60, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    const listeners = [];
    cardRefs.current.forEach((card) => {
      if (!card) return;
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
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#060913] text-white py-28 px-6 md:px-12 flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-14">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#0b1120]/85 backdrop-blur-2xl border border-teal-500/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
            <span className="text-teal-400 font-bold">EPISODE 01</span>
            <span className="text-white/40">|</span>
            <span>ABOUT THE ENGINEER</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {about.titleLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400">
              {about.titleLine2}
            </span>
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Bio (Span 7) */}
          <div
            ref={addToRefs}
            className="md:col-span-7 p-8 md:p-11 bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 rounded-[2.25rem] shadow-2xl flex flex-col justify-between relative group hover:border-teal-400/60 transition-all duration-500 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(20,184,166,0.14), transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div className="absolute top-0 right-0 p-8 text-white/5 font-mono text-7xl font-black pointer-events-none" aria-hidden="true">
              01
            </div>

            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                Profile &amp; Background
              </h3>
              <p className="text-base md:text-lg font-medium text-white/90 leading-relaxed">
                {about.paragraphs[0]}
              </p>
              <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
                {about.paragraphs[1]}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap gap-2 relative z-10">
              {['Bengaluru, India', 'B.Tech ECE (2023)', 'Full-Stack + GenAI'].map((pill) => (
                <span
                  key={pill}
                  className="px-3.5 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-mono text-white/80"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Three Concise Capability Cards (Span 5) */}
          <div
            ref={addToRefs}
            className="md:col-span-5 p-8 md:p-11 bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 rounded-[2.25rem] shadow-2xl flex flex-col justify-between relative group hover:border-teal-400/60 transition-all duration-500 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(20,184,166,0.14), transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div className="absolute top-0 right-0 p-8 text-white/5 font-mono text-7xl font-black pointer-events-none" aria-hidden="true">
              02
            </div>

            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                What I Build
              </h3>
              <ul className="space-y-4 text-sm text-white/80 font-light">
                {about.capabilities.map((cap) => (
                  <li key={cap.title} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="font-semibold text-white mb-1">{cap.title}</div>
                    <p className="text-xs text-white/70 leading-relaxed">{cap.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Core Technical Ecosystem (Span 12) */}
          <div
            ref={addToRefs}
            className="md:col-span-12 p-8 md:p-10 bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 rounded-[2.25rem] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-teal-400/60 transition-all duration-500 overflow-hidden relative group"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(20,184,166,0.14), transparent 70%)',
              }}
              aria-hidden="true"
            />

            <div className="space-y-1.5 text-left relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                Primary Stack
              </h3>
              <p className="text-base md:text-lg font-semibold text-white">
                Web applications, modular APIs, relational data, and practical AI integrations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 relative z-10">
              {about.coreStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-2 rounded bg-white/[0.04] border border-white/10 text-xs font-mono text-white hover:bg-teal-500/20 hover:border-teal-400/40 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;