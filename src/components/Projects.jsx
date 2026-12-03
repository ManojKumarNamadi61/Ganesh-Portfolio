import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);

  const [selectedProject, setSelectedProject] = useState(null);
  const projectsData = portfolioData.projects;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.set([folderBackRef.current, folderFrontRef.current], {
        xPercent: -50,
        yPercent: -50,
      });
      gsap.set(folderFrontRef.current, { transformOrigin: 'bottom center' });

      if (prefersReducedMotion) {
        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          const w = card.offsetWidth || 360;
          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x: (i - 1) * (w + 36),
            y: -20,
            scale: 1,
            rotation: 0,
            zIndex: 70,
          });
        });
        return;
      }

      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-5, 5),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop, isMobile } = context.conditions;

          if (isDesktop) {
            let floatTween;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 55%',
                end: 'bottom 40%',
                toggleActions: 'play reverse play reverse',
                onEnter: () => {
                  if (floatTween) floatTween.kill();
                },
                onEnterBack: () => {
                  if (floatTween) floatTween.kill();
                },
                onLeave: () => {
                  if (floatTween) floatTween.kill();
                },
                onLeaveBack: () => {
                  if (floatTween) floatTween.kill();
                },
              },
              onComplete: () => {
                floatTween = gsap.to(cardsRef.current, {
                  y: '+=8',
                  duration: 3.5,
                  yoyo: true,
                  repeat: -1,
                  ease: 'sine.inOut',
                  stagger: { amount: 1.0, from: 'center' },
                });
              },
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 1.0,
              ease: 'power3.inOut',
            });

            tl.to(
              cardsRef.current,
              {
                y: -140,
                scale: 0.92,
                zIndex: 70,
                duration: 0.55,
                stagger: 0.06,
                ease: 'back.out(1.2)',
              },
              '-=0.5'
            );

            tl.to(
              cardsRef.current,
              {
                x: (i) => {
                  const w =
                    Math.max(...cardsRef.current.map((c) => c?.offsetWidth || 0)) || 360;
                  const gap = 34;
                  return (i - 1) * (w + gap);
                },
                y: -25,
                rotation: (i) => (i - 1) * 1.5,
                scale: 1,
                duration: 1.15,
                stagger: { amount: 0.25, from: 'center' },
                ease: 'expo.out',
              },
              '-=0.2'
            );
          }

          if (isMobile) {
            const cardW = window.innerWidth * 0.8;
            const gap = 20;

            mobileCardsRef.current.forEach((card, i) => {
              if (!card) return;
              gsap.set(card, {
                x: -(i * (cardW + gap)),
                y: 0,
                scale: 0.4,
                opacity: 0,
                rotation: gsap.utils.random(-10, 10),
              });
            });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 65%',
              },
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 0.8,
              ease: 'power3.inOut',
            });

            tl.to(
              mobileCardsRef.current,
              {
                y: -80,
                opacity: 1,
                scale: 0.85,
                duration: 0.5,
                stagger: 0.06,
                ease: 'back.out(1.2)',
              },
              '-=0.35'
            );

            tl.to(
              mobileCardsRef.current,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1,
                duration: 0.75,
                stagger: 0.08,
                ease: 'expo.out',
                onComplete: () => {
                  if (mobileCarouselRef.current) {
                    mobileCarouselRef.current.style.overflowX = 'auto';
                    mobileCarouselRef.current.style.pointerEvents = 'auto';
                  }
                },
              },
              '-=0.2'
            );
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#060913] min-h-[100svh] md:min-h-[125vh] relative font-sans overflow-x-clip text-white w-full flex flex-col items-center justify-center py-24 md:py-32"
    >
      {/* Background Title Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0" aria-hidden="true">
        <span className="text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-white/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          PROJECTS
        </span>
      </div>

      {/* Section Header */}
      <div className="relative z-20 max-w-7xl w-full px-6 md:px-12 mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0b1120]/85 border border-teal-500/40 text-[11px] font-mono uppercase tracking-widest text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
            <span className="text-teal-400 font-bold">EPISODE 03</span>
            <span className="text-white/40">|</span>
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            SELECTED WORK &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400">
              CASE STUDIES.
            </span>
          </h2>
        </div>
        <p className="text-xs md:text-sm text-white/65 max-w-sm">
          Click any project card to inspect the problem addressed, verified features, stack, and illustrative interface overview.
        </p>
      </div>

      {/* Ambient Teal Glow behind folder */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-teal-500/12 rounded-full blur-[160px] pointer-events-none z-0"
      />

      {/* Main Perspective Container */}
      <div className="mt-10 relative w-full max-w-7xl h-[460px] md:h-[520px] flex items-center justify-center perspective-[2000px] z-10">
        {/* Origin Container */}
        <div className="relative w-0 h-0 transform-style-3d">
          {/* Folder Back */}
          <div
            ref={folderBackRef}
            aria-hidden="true"
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#0f172a] rounded-[24px] border border-teal-500/40 shadow-[0_20px_50px_rgba(20,184,166,0.18)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#16213a] rounded-t-xl border-t border-teal-500/30" />
            <div className="relative z-10 text-teal-400 font-mono font-black text-2xl tracking-widest uppercase opacity-60">
              ARCHIVE_SLOTS
            </div>
          </div>

          {/* Desktop Project Cards (3 Featured Projects) */}
          {projectsData.map((project, i) => (
            <div
              key={project.slug}
              ref={(el) => (cardsRef.current[i] = el)}
              className="hidden md:block absolute w-[30vw] max-w-[375px] min-h-[340px] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <article className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#0f172a]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:scale-[1.03] hover:border-teal-400 hover:shadow-[0_35px_80px_rgba(20,184,166,0.22)] hover:-translate-y-1.5 relative z-10 p-6 flex flex-col justify-between gap-4">
                {/* Top Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-teal-300 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/25">
                    {project.episode}
                  </span>
                  <span className="text-[10px] font-mono text-white/75 border border-white/20 px-2 py-0.5 rounded">
                    {project.badge}
                  </span>
                </div>

                {/* Middle Title & Description */}
                <div className="space-y-2 my-auto">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-black text-white tracking-tight group-hover:text-teal-300 transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/75 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-white/80 bg-white/5 px-2 py-0.5 rounded border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Case Study Button */}
                <div className="pt-1 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-950 bg-teal-400 hover:bg-teal-300 px-4 py-2 rounded transition-colors cursor-pointer"
                  >
                    View Case Study
                    <span aria-hidden="true">→</span>
                  </button>
                  <div className="w-2 h-2 rounded-full bg-teal-400 group-hover:shadow-[0_0_15px_#14b8a6] transition-all" aria-hidden="true" />
                </div>
              </article>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div
            ref={folderFrontRef}
            aria-hidden="true"
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#16213a] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex flex-col justify-end p-6 border-t border-teal-500/40">
              <div className="w-20 h-1.5 bg-white/20 rounded-full mx-auto mb-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div
        ref={mobileCarouselRef}
        className="md:hidden relative w-screen py-6 flex items-center gap-5 px-[10vw] z-[80] snap-x snap-mandatory overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {projectsData.map((project, i) => (
          <article
            key={`mob-${project.slug}`}
            ref={(el) => (mobileCardsRef.current[i] = el)}
            className="shrink-0 w-[82vw] snap-center will-change-transform relative z-10 rounded-[24px] overflow-hidden border border-white/15 bg-[#0f172a] p-6 flex flex-col justify-between gap-4 shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded">
                {project.episode}
              </span>
              <span className="text-[10px] font-mono text-white/75 border border-white/20 px-2 py-0.5 rounded">
                {project.badge}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-white leading-snug">{project.title}</h3>
              <p className="text-xs text-white/75 font-light leading-relaxed">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="text-[10px] font-mono text-white/75 bg-white/5 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="mt-1 inline-flex items-center justify-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-950 bg-teal-400 hover:bg-teal-300 px-4 py-2.5 rounded"
            >
              View Case Study →
            </button>
          </article>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[10000] bg-[#060913]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0f172a] border border-teal-500/40 rounded-3xl p-6 md:p-10 text-white shadow-[0_30px_90px_rgba(0,0,0,0.95)] my-auto max-h-[90vh] overflow-y-auto space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-teal-300 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/30">
                    {selectedProject.episode} // {selectedProject.badge}
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    {selectedProject.category}
                  </span>
                </div>
                <h3 id="case-study-title" className="text-2xl md:text-3xl font-black text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="shrink-0 p-2 rounded-lg border border-white/20 bg-white/5 hover:border-teal-400 text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Problem Addressed */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                Problem Addressed
              </h4>
              <p className="text-sm text-white/80 leading-relaxed">
                {selectedProject.problemAddressed}
              </p>
            </div>

            {/* Contributions & Selected Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5 p-5 rounded-2xl bg-[#060913]/60 border border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                  Contributions
                </h4>
                <ul className="space-y-2 text-xs text-white/80 leading-relaxed">
                  {selectedProject.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-teal-400 font-bold" aria-hidden="true">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 p-5 rounded-2xl bg-[#060913]/60 border border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 gap-1.5 text-xs text-white/80">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Illustrative Interface Preview */}
            <div className="space-y-3 p-5 rounded-2xl bg-[#060913] border border-white/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-teal-300 font-bold">
                  {selectedProject.preview.label}
                </span>
                <span className="text-[10px] font-mono text-white/40 uppercase">
                  Preview Schematic
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedProject.preview.rows.map((row) => (
                  <div key={row.col1} className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-xs font-bold text-white">{row.col1}</div>
                    <div className="text-[11px] text-white/65 mt-1">{row.col2}</div>
                  </div>
                ))}
              </div>
            </div>

            {selectedProject.disclaimer && (
              <p className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 leading-relaxed">
                Note: {selectedProject.disclaimer}
              </p>
            )}

            {/* Technology Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded bg-white/5 border border-white/15 text-xs font-mono text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded border border-white/20 text-xs font-mono uppercase tracking-wider text-white/80 hover:border-teal-400 hover:text-white transition-colors"
              >
                ← Back to Projects
              </button>

              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded border border-white/25 text-xs font-mono uppercase tracking-wider text-white hover:border-teal-400"
                  >
                    Live Demo
                  </a>
                )}
                {selectedProject.sourceUrl && (
                  <a
                    href={selectedProject.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded border border-white/25 text-xs font-mono uppercase tracking-wider text-white hover:border-teal-400"
                  >
                    Source Code
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded bg-teal-400 hover:bg-teal-300 text-xs font-mono font-bold uppercase tracking-wider text-slate-950 transition-colors"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;