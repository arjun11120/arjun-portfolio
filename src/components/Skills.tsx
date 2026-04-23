import React from 'react';
import { motion } from 'motion/react';

const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "Python", "TypeScript"]
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "Mongo"]
  },
  {
    title: "Tools",
    items: ["AWS Glue", "ETL", "Webpack 5", "Docker", "Git", "Figma", "Storybook"]
  },
  {
    title: "Architecture",
    items: ["Micro Frontend", "Webpack Module Federation", "Single-spa", "Monorepo (NX)", "CI/CD"]
  },
  {
    title: "Frameworks",
    items: ["ReactJS", "Next JS", "Redux", "Node.js", "Python Django", "Flask", "MUI", "Tailwind"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-display text-on-surface whitespace-nowrap"><span className="text-secondary">#</span>skills</h2>
        <div className="flex-1 h-px bg-outline-variant/30"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 items-start">
        <div className="w-full lg:w-1/3 grid grid-cols-5 grid-rows-5 gap-2 relative h-48 md:h-64">
          <div className="absolute inset-0 dot-pattern opacity-40"></div>
          <div className="col-start-1 row-start-1 col-span-2 row-span-2 border border-outline-variant/60"></div>
          <div className="col-start-4 row-start-3 col-span-2 row-span-2 border border-secondary/40"></div>
          <div className="col-start-2 row-start-4 col-span-1 row-span-1 border border-outline-variant bg-surface shadow-lg"></div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, idx) => (
            <motion.div 
              key={group.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="border border-outline-variant bg-surface-container-low h-fit"
            >
              <div className="p-2 border-b border-outline-variant font-display text-sm font-semibold text-on-surface uppercase tracking-wider bg-surface-container">
                {group.title}
              </div>
              <div className="p-3 flex flex-wrap gap-x-4 gap-y-2 text-on-surface-variant font-sans text-xs">
                {group.items.map(item => (
                  <span key={item} className="hover:text-secondary transition-colors cursor-default">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
