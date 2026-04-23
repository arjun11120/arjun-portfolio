import React from 'react';
import { Github, Linkedin, Codepen, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export const SocialSidebar = () => {
  return (
    <aside id="social-sidebar" className="fixed left-0 top-1/2 -translate-y-1/2 border-r border-outline-variant/30 bg-transparent flex flex-col items-center gap-6 py-8 px-4 z-40 hidden lg:flex">
      <div className="rotate-90 origin-center whitespace-nowrap font-mono text-[10px] text-slate-500 tracking-[0.2em] mb-12">SOCIALS</div>
      
      <motion.div 
        className="flex flex-col gap-6"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, staggerChildren: 0.1 }}
      >
        {[
          { icon: Github, label: 'github', url: 'https://github.com/arjun11120' },
          { icon: Linkedin, label: 'linkedin', url: 'https://linkedin.com/in/arjun-krishnakumar11120' },
          { icon: Terminal, label: 'terminal', url: '#' }
        ].map(({ icon: Icon, label, url }) => (
          <motion.a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            whileHover={{ x: 4, color: '#f0b0ff' }}
            className="text-slate-500 transition-colors border-l-2 border-transparent hover:border-secondary pl-1"
          >
            <Icon className="w-5 h-5" />
          </motion.a>
        ))}
      </motion.div>
    </aside>
  );
};
