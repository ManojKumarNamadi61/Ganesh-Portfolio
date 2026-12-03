import { portfolioData } from '../data/portfolio';

const Experience = () => {
  const { experience, education, certifications } = portfolioData;

  return (
    <section
      id="experience"
      className="relative w-full bg-[#090e1c] text-white py-28 px-6 md:px-12 border-t border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#060913]/85 backdrop-blur-2xl border border-teal-500/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" aria-hidden="true" />
              <span className="text-teal-400 font-bold">EPISODE 04</span>
              <span className="text-white/40">|</span>
              <span>EXPERIENCE &amp; CREDENTIALS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              PROFESSIONAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400">
                TIMELINE.
              </span>
            </h2>
          </div>
          <p className="text-xs md:text-sm text-white/65 max-w-sm leading-relaxed">
            Full-stack product engineering, API design, database work, and Generative AI integration across industry, freelance, and internship roles.
          </p>
        </div>

        {/* Reverse-Chronological Experience Timeline */}
        <div className="space-y-6">
          {experience.map((item, idx) => (
            <article
              key={`${item.company}-${item.period}`}
              className="p-7 md:p-10 bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] hover:border-teal-400/50 transition-all duration-300 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-teal-400 font-bold">
                    0{idx + 1} // {item.period}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm text-white/80 font-medium">{item.company}</p>
                </div>
                <span className="text-xs font-mono text-white/65 bg-white/5 border border-white/10 px-3 py-1.5 rounded self-start md:self-center">
                  {item.location}
                </span>
              </div>

              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-white/75 font-light">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-teal-400 font-bold mt-0.5" aria-hidden="true">›</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Compact Education & Certifications Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education (Span 5) */}
          <div className="lg:col-span-5 p-8 bg-[#0f172a]/90 border border-white/10 rounded-[2rem] space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-xl bg-[#060913]/65 border border-white/10 space-y-1"
                >
                  <div className="font-bold text-white text-sm md:text-base">{edu.degree}</div>
                  <div className="text-xs text-white/75">{edu.institution}</div>
                  <div className="text-xs font-mono text-teal-300">{edu.meta}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications (Span 7) */}
          <div className="lg:col-span-7 p-8 bg-[#0f172a]/90 border border-white/10 rounded-[2rem] space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">
              Certifications
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="p-4 rounded-xl bg-[#060913]/65 border border-white/10 flex flex-col justify-between gap-2"
                >
                  <span className="text-sm font-semibold text-white leading-snug">
                    {cert.title}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/55">
                    <span>
                      {[cert.issuer, cert.date].filter(Boolean).join(' • ') || 'Verified record'}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:underline"
                      >
                        View Credential
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
