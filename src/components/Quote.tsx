import React from 'react';
import { motion } from 'motion/react';

export const Quote = () => {
  return (
    <section id="quote" className="py-20 flex justify-center">
      <motion.div 
        className="relative group max-w-2xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute -top-6 -left-4 text-6xl text-outline-variant font-display opacity-50 select-none">"</div>
        <div className="border border-outline-variant p-8 md:p-12 bg-surface-container-low shadow-xl">
          <h2 className="text-2xl md:text-3xl font-display text-on-surface italic leading-relaxed text-center">
            Committed to enhancing user experiences through innovative and efficient web applications.
          </h2>
        </div>
        <div className="border-x border-b border-outline-variant p-4 text-right bg-surface-container-low w-fit ml-auto">
          <span className="text-on-surface-variant font-sans text-sm">- Technical Summary</span>
        </div>
        <div className="absolute -bottom-6 -right-4 text-6xl text-outline-variant font-display opacity-50 select-none">"</div>
      </motion.div>
    </section>
  );
};
