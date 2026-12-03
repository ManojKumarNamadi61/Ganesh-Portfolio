import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { portfolioData } from '../data/portfolio';

const NetflixPreloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (onComplete) onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      tl.set(preloaderRef.current, { autoAlpha: 1 })
        .fromTo(
          contentRef.current,
          { scale: 0.95, opacity: 0, filter: 'blur(8px)' },
          { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }
        )
        .to(contentRef.current, {
          scale: 1.05,
          opacity: 0,
          filter: 'blur(10px)',
          duration: 0.35,
          ease: 'power2.in',
          delay: 0.45,
        })
        .to(preloaderRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
        });
    }, preloaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      onClick={() => onComplete && onComplete()}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[9999] bg-[#060913] flex items-center justify-center select-none overflow-hidden cursor-pointer"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-4">
        <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
        <p
          className="text-2xl md:text-3xl font-black uppercase tracking-[0.3em] text-white"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          {portfolioData.profile.shortName}
        </p>
      </div>
    </div>
  );
};

export default NetflixPreloader;