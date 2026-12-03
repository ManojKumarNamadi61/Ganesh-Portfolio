import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
  const ref = useRef(null);
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#060913] w-full min-h-[80vh] relative overflow-hidden flex items-end pt-32 pb-0 border-t border-white/10"
    >
      {/* Background Teal Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/12 rounded-full blur-[160px] pointer-events-none z-0"
      />

      {/* Huge Background Parallax Watermark Text */}
      <motion.div
        style={{ y }}
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-10"
      >
        <span
          className="text-[25vw] leading-[0.75] font-black text-teal-400 uppercase tracking-tighter select-none scale-y-[1.6] origin-top"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </span>
      </motion.div>

      {/* Contact Card Overlay (Direct channels only, no form) */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="bg-[#0f172a]/95 backdrop-blur-2xl border-t border-l border-white/15 w-full md:w-[90%] lg:w-[82%] p-8 md:p-16 text-white flex flex-col justify-between rounded-tl-[3rem] shadow-[0_-25px_60px_rgba(0,0,0,0.9)] relative overflow-hidden gap-10"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-90"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-teal-500/10 border border-teal-500/30 text-xs font-mono uppercase tracking-widest text-teal-300">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
              <span>EPISODE 05 // GET IN TOUCH</span>
            </div>
            <span className="text-xs font-mono text-white/50 tracking-wider">
              {profile.location}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                Let&apos;s build something useful.
              </h2>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed max-w-md">
                Have a role, project, or collaboration in mind? Get in touch.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={profile.socials.email}
                  className="px-6 py-3 rounded bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold uppercase tracking-widest text-xs inline-flex items-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.35)]"
                >
                  Send Email
                  <span aria-hidden="true">→</span>
                </a>
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded border border-white/20 hover:border-teal-400 text-xs font-mono uppercase tracking-wider text-white transition-colors"
                  >
                    Download Resume
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              <div className="p-5 rounded-2xl bg-[#060913]/70 border border-white/10 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                  Direct Email
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={profile.socials.email}
                    className="text-sm md:text-base font-mono text-white hover:text-teal-300 transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3.5 py-1.5 rounded bg-white/10 hover:bg-teal-400 hover:text-slate-950 text-xs font-mono uppercase tracking-wider text-white transition-colors cursor-pointer"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div aria-live="polite" className="text-xs font-mono text-teal-300 min-h-[16px]">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#060913]/70 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                    Location
                  </div>
                  <div className="text-sm text-white/85">{profile.location}</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#060913]/70 border border-white/10 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                    Profiles
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-teal-300 hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-teal-300 hover:underline"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>

              {profile.showPhone && (
                <div className="p-5 rounded-2xl bg-[#060913]/70 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                    Phone
                  </div>
                  <div className="text-sm font-mono text-white/85">{profile.phone}</div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;