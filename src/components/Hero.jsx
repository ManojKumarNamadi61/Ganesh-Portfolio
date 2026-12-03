import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { portfolioData } from '../data/portfolio';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const Hero = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const spotlightRef = useRef(null);
  const contentRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { profile, hero } = portfolioData;

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.fromTo(
          section.querySelector('header'),
          { y: -40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 }
        )
          .fromTo(
            content.querySelectorAll('.hero-anim-item'),
            { y: 40, opacity: 0, filter: 'blur(8px)' },
            { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.1 },
            '-=0.55'
          )
          .fromTo(
            card,
            { scale: 0.82, opacity: 0, rotationY: 25, rotationX: -10 },
            { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.1, ease: 'back.out(1.2)' },
            '-=0.75'
          );
      }

      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      if (!isFinePointer || prefersReducedMotion) return;

      const xTilt = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });
      const yTilt = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
      const glareX = gsap.quickTo(glareRef.current, 'x', { duration: 0.3, ease: 'power2.out' });
      const glareY = gsap.quickTo(glareRef.current, 'y', { duration: 0.3, ease: 'power2.out' });

      const handleMouseMove = (e) => {
        const rect = section.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
        }

        const cardRect = card.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
        const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

        const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 14;
        const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 14;

        xTilt(rotateY);
        yTilt(rotateX);

        glareX(x - cardRect.left - cardRect.width / 2);
        glareY(y - cardRect.top - cardRect.height / 2);
      };

      const handleMouseEnter = () => {
        if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
      };

      const handleMouseLeave = () => {
        if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
        xTilt(0);
        yTilt(0);
      };

      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseenter', handleMouseEnter);
      section.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mouseenter', handleMouseEnter);
        section.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#060913] overflow-hidden flex flex-col justify-between md:cursor-none"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {/* Sticky Developer Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#060913]/85 backdrop-blur-xl border-b border-white/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="text-2xl font-black text-teal-400 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(20,184,166,0.45)]"
          >
            {profile.shortName}
            <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" aria-hidden="true" />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-xs font-mono uppercase tracking-widest text-white/80">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-teal-400 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex px-5 py-2 rounded bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.35)] hover:scale-105 active:scale-95"
              >
                Resume
              </a>
            ) : (
              <a
                href="#contact"
                className="hidden sm:inline-flex px-5 py-2 rounded bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.35)] hover:scale-105 active:scale-95"
              >
                Contact
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 rounded border border-white/20 bg-white/5 text-white hover:border-teal-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-white/10 bg-[#090e1c]/95 backdrop-blur-2xl px-6 py-5 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-mono uppercase tracking-widest text-white/85 hover:text-teal-400 py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex justify-center px-5 py-2.5 rounded bg-teal-500 text-slate-950 font-bold text-xs uppercase tracking-widest"
              >
                Download Resume
              </a>
            )}
          </nav>
        )}
      </header>

      {/* 1. Background Gradient & Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#090e1c]/90 to-[#060913] z-0" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.07]">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...hero.marqueeRoles, ...hero.marqueeRoles].map((role, idx) => (
              <span key={idx} className="text-[12vw] font-black text-teal-400 mx-8 uppercase tracking-tighter">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Direct Mouse Tracking Spotlight Beam */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="hidden md:block absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-10 opacity-0 blur-[90px] transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(20,184,166,0.28) 0%, rgba(14,165,233,0.08) 40%, transparent 70%)',
        }}
      />

      {/* 3. Main Content Layer */}
      <div
        ref={contentRef}
        className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-between pt-28 pb-10 gap-10"
      >
        {/* Top Eyebrow Badge */}
        <div className="hero-anim-item flex flex-wrap items-center justify-between gap-3 w-full">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded bg-[#0b1120]/80 backdrop-blur-2xl border border-teal-500/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
            <span className="text-teal-400 font-bold tracking-wider">{profile.eyebrow}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-white/60 tracking-wider">
            <span className="px-2.5 py-0.5 border border-white/20 rounded bg-[#0b1120]/60">BENGALURU, IN</span>
            <span className="px-2.5 py-0.5 border border-white/20 rounded bg-[#0b1120]/60">REACT • NESTJS • AI</span>
          </div>
        </div>

        {/* Main Center Cinematic Stage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 my-auto">
          {/* Left Side: Developer Story & Description */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-5 text-left">
            <div className="hero-anim-item flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-0.5 bg-teal-500 text-slate-950 font-black text-xs rounded tracking-widest shadow-[0_0_20px_rgba(20,184,166,0.45)]">
                {profile.monogram}
              </span>
              <span className="text-white/80 text-xs font-mono tracking-widest uppercase">
                {profile.name}
              </span>
            </div>

            <h1 className="hero-anim-item text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-white leading-[1.02] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
              {hero.headlinePrefix} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400">
                {hero.headlineHighlight}
              </span>
            </h1>

            {/* Compact Proof Strip */}
            <div className="hero-anim-item flex flex-wrap items-center gap-2 text-[11px] font-mono text-teal-300 font-semibold">
              {hero.proofStrip.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 bg-teal-500/10 border border-teal-500/30 rounded text-teal-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="hero-anim-item text-sm md:text-base text-white/80 font-light leading-relaxed max-w-lg">
              {hero.supportingCopy}
            </p>

            {/* Action Button Set */}
            <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                className="px-7 py-3.5 bg-white text-slate-950 font-bold text-xs uppercase tracking-widest rounded hover:bg-teal-400 hover:text-slate-950 transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.15)] flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                View My Projects
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 bg-[#0f172a]/90 text-white border border-white/20 font-bold text-xs uppercase tracking-widest rounded hover:bg-[#1e293b] hover:border-teal-400/60 transition-all duration-300 shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links & Optional Resume Link */}
            <div className="hero-anim-item flex flex-wrap items-center gap-5 pt-1 text-xs font-mono text-white/70">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-400 transition-colors underline underline-offset-4 decoration-white/20"
              >
                GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-400 transition-colors underline underline-offset-4 decoration-white/20"
              >
                LinkedIn
              </a>
              <a
                href={profile.socials.email}
                className="hover:text-teal-400 transition-colors underline underline-offset-4 decoration-white/20"
              >
                Email
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-teal-200 transition-colors underline underline-offset-4"
                >
                  Download Resume
                </a>
              )}
            </div>
          </div>

          {/* Center: Interactive 3D Holographic Tilt Poster Frame (BG Monogram + Illustrative Skill Pipeline) */}
          <div className="lg:col-span-4 flex justify-center perspective-[1200px]">
            <div
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 bg-gradient-to-r from-teal-500/45 via-cyan-500/25 to-sky-600/20 rounded-3xl blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative w-[290px] sm:w-[320px] p-5 bg-[#0f172a]/95 backdrop-blur-2xl rounded-2xl border border-teal-500/40 shadow-[0_40px_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between min-h-[370px]">
                <div
                  ref={glareRef}
                  aria-hidden="true"
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform-gpu z-40"
                />

                {/* Top Monogram Header */}
                <div className="flex items-center justify-between relative z-20">
                  <span className="px-2.5 py-1 bg-teal-500 text-slate-950 font-mono text-[10px] font-bold tracking-widest rounded shadow">
                    SKILL OVERVIEW
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#060913]/90 border border-teal-500/40 flex items-center justify-center font-black text-sm tracking-tight text-white">
                    {profile.monogram}
                  </div>
                </div>

                {/* Illustrative Architecture Flow: Frontend -> Backend APIs -> Database -> AI Workflows */}
                <div className="relative z-20 my-5 space-y-2.5">
                  {hero.pipelineSteps.map((step, idx) => (
                    <div key={step.label}>
                      <div className="p-3 rounded-xl bg-[#060913]/80 border border-white/10 group-hover:border-teal-400/40 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white tracking-wide">
                            {step.label}
                          </span>
                          <span className="text-[10px] font-mono text-teal-400">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-white/65 mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                      {idx < hero.pipelineSteps.length - 1 && (
                        <div className="flex justify-center py-0.5" aria-hidden="true">
                          <span className="text-[10px] font-mono text-teal-400/80">↓</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="relative z-20 text-[10px] font-mono text-white/50 uppercase tracking-wider text-center pt-2 border-t border-white/10">
                  Illustrative end-to-end stack overview
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Technical Specs & Direct Links */}
          <div className="hero-anim-item lg:col-span-3 flex flex-col items-start lg:items-end space-y-4 text-left lg:text-right">
            <div className="p-5 bg-[#0b1120]/85 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl w-full max-w-xs space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
                Core Technologies
              </h2>
              <p className="text-xs text-white/80 leading-relaxed font-light">
                React.js, Next.js, NestJS, TypeScript, Python, Prisma ORM, MySQL &amp; OpenAI APIs (RAG / AI Agents).
              </p>
              <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-white/55">
                {profile.location}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ticker */}
        <div className="hero-anim-item flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white/50 tracking-widest uppercase">
          <span>FULL STACK &amp; GENERATIVE AI</span>
          <span>[ {profile.name.toUpperCase()} // PORTFOLIO ]</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;