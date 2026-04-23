import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const Contacts = () => {
  return (
    <section id="contact" className="py-20 pb-32">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-display text-on-surface whitespace-nowrap"><span className="text-secondary">#</span>contacts</h2>
        <div className="flex-1 h-px bg-outline-variant/30"></div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-12">
        <motion.div 
          className="max-w-md space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-on-surface-variant font-sans leading-relaxed">
            I’m interested in freelance opportunities. However, if you have other request or question, don’t hesitate to contact me.
          </p>
        </motion.div>

        <motion.div 
          className="border border-outline-variant p-6 bg-surface-container-low min-w-[300px] shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display text-sm font-semibold text-on-surface mb-6 uppercase tracking-widest">Message me here</h3>
          <div className="space-y-4">
            <a href="mailto:arjunarjun2159@gmail.com" className="flex items-center gap-3 text-on-surface-variant hover:text-secondary transition-colors group">
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-sans text-sm">arjunarjun2159@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 text-on-surface-variant hover:text-secondary transition-colors group cursor-pointer">
              <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-sans text-sm">+91 7593911819</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
