import { useEffect, useState } from 'react';
import { ChevronDown, Dribbble, Figma, Globe, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import hamburgerIcon from '../assets/hamburger.png';

const NAV_IDS = ['home', 'projects', 'about-me', 'contact'] as const;

function parseHashSection(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return NAV_IDS.includes(raw as (typeof NAV_IDS)[number]) ? raw : 'home';
}

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(() =>
    typeof window !== 'undefined' ? parseHashSection() : 'home',
  );
  const navItems = [
    { id: 'home', label: 'home' },
    { id: 'projects', label: 'works' },
    { id: 'about-me', label: 'about-me' },
    { id: 'contact', label: 'contacts' },
  ];
  const mobileSocials = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/arjun11120' },
    { icon: Dribbble, label: 'Dribbble', url: 'https://dribbble.com' },
    { icon: Figma, label: 'Figma', url: 'https://figma.com' },
  ];

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onHashChange = () => setActiveSection(parseHashSection());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const id = visible[0].target.id;
        if (NAV_IDS.includes(id as (typeof NAV_IDS)[number])) {
          setActiveSection(id);
        }
      },
      {
        root: null,
        rootMargin: '-72px 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleMobileNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);

    // Delay until menu close state is applied so scrolling is not blocked.
    requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    });
  };


  return (
    <>
    <header id="navbar" className="bg-[#0d141d]/80 backdrop-blur-md border-b border-outline-variant/30 sticky top-0 z-50 overflow-visible">
      <nav className="max-w-5xl mx-auto flex justify-between items-center h-16 px-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold text-slate-100 font-display tracking-tighter uppercase"
        >
          ARJUN_PORTFOLIO
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 font-display tracking-tighter uppercase text-xs">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`${activeSection === item.id ? 'text-secondary' : 'text-slate-400'} before:content-['#'] before:mr-0.5 hover:text-slate-100 transition-colors`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <button className="text-slate-400 hover:text-slate-100 transition-colors cursor-pointer">
            <Globe className="w-5 h-5" />
          </button>
        </div>

        <button
          className="md:hidden text-slate-100 cursor-pointer relative w-8 h-8 flex items-center justify-center"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isMobileMenuOpen ? (
              <motion.span
                key="close-icon"
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </motion.span>
            ) : (
              <motion.img
                key="menu-icon"
                src={hamburgerIcon}
                alt=""
                initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="w-6 h-6 object-contain absolute inset-0 m-auto"
              />
            )}
          </AnimatePresence>
        </button>
      </nav>
    </header>

      <AnimatePresence initial={false}>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            style={{ willChange: 'transform' }}
            className="md:hidden fixed left-0 right-0 top-16 bottom-0 z-[45] w-full max-w-full bg-[#1a212d] border-t border-outline-variant/30 overflow-y-auto overflow-x-hidden touch-pan-y"
          >
            <div className="min-h-full min-h-[calc(100dvh-4rem)] px-4 py-6 flex flex-col">
              <div className="flex flex-col gap-6 font-display tracking-tight lowercase text-[28px] sm:text-[32px] leading-tight">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleMobileNavClick(item.id);
                    }}
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.25 }}
                    className={`${activeSection === item.id ? 'text-slate-100' : 'text-slate-400'} before:content-['#'] before:mr-1 before:text-secondary hover:text-slate-100 transition-colors`}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.06, duration: 0.25 }}
                className="mt-10 flex items-center gap-1 text-3xl leading-none font-display tracking-tight text-slate-200 lowercase w-fit"
                type="button"
              >
                EN
                <ChevronDown className="w-5 h-5 text-slate-400 mt-2" />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.06 + 0.08, duration: 0.25 }}
                className="mt-auto pt-12 pb-4 flex items-center justify-center gap-10"
              >
                {mobileSocials.map(({ icon: Icon, label, url }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <Icon className="w-9 h-9" />
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
