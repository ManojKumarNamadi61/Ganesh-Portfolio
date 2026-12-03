import { portfolioData } from '../data/portfolio';

const Footer = () => {
  const { profile } = portfolioData;

  return (
    <footer className="bg-[#060913] text-white py-16 px-6 md:px-12 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-10">
        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-2xl font-black text-teal-400 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(20,184,166,0.45)]">
              {profile.name.toUpperCase()}
              <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" aria-hidden="true" />
            </div>
            <p className="text-xs font-mono text-white/60 tracking-widest uppercase">
              Full Stack Development &amp; Generative AI.
            </p>
          </div>

          {/* Back to Top & Section Anchors */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href="#home" className="hover:text-teal-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-teal-400 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Socials & Location */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs font-mono text-white/65">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition-colors uppercase tracking-wider"
            >
              GitHub ↗
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition-colors uppercase tracking-wider"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.socials.email}
              className="hover:text-teal-400 transition-colors uppercase tracking-wider"
            >
              {profile.email}
            </a>
          </div>

          <div className="text-white/50 tracking-widest uppercase">
            {profile.location}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5 text-[11px] font-mono text-white/45 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <a href="#home" className="text-teal-400 hover:text-teal-300 transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;