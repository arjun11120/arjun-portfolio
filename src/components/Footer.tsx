import { Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30 mt-20">
      <div className="max-w-5xl mx-auto min-w-0 py-16 px-6 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="font-bold text-slate-200 font-display text-sm uppercase tracking-widest">ARJUN_PORTFOLIO</div>
            <span className="text-slate-500 font-mono text-xs">arjunarjun2159@gmail.com</span>
          </div>
          <p className="text-slate-400 font-display text-xs uppercase tracking-[0.2em]">Software Engineer and Full-Stack Developer</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-slate-200 font-display text-sm uppercase tracking-widest">Media</h3>
          <div className="flex gap-4">
            <a href="https://github.com/arjun11120" className="text-slate-500 hover:text-secondary transition-colors transition-transform hover:scale-110">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="md:col-span-full border-t border-outline-variant/20 pt-8 w-full min-w-0 flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:gap-6 md:text-left">
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest opacity-60 max-w-full px-1">
            © 2024 Crafted by Arjun -&gt;
          </p>
          <nav
            className="flex w-full max-w-full min-w-0 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-wide opacity-60 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4 sm:gap-y-2 md:w-auto md:justify-end md:tracking-[0.2em]"
            aria-label="Footer links"
          >
            <a className="text-slate-500 hover:text-slate-100 transition-colors px-1 py-0.5" href="#">
              email_me
            </a>
            <a className="text-slate-500 hover:text-slate-100 transition-colors px-1 py-0.5" href="#">
              source_code
            </a>
            <a className="text-slate-500 hover:text-slate-100 transition-colors px-1 py-0.5" href="#">
              privacy_policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
