import React from 'react';
import { motion } from 'motion/react';

const projects = [
  {
    title: "Big Data Analysis Platform",
    tags: "React, Python Flask, MySQL, AWS Glue",
    description: "End-to-end data management solution with robust sanitization and real-time analytics dashboards.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgXCVYLQrDWyimnFQ_F4A8CxTknujo5Iqv28UhV8WJ62fe_NvJzcJzkPxZFPZZy63aKscV7kIEXyhp9ubcNbQFiI1upLP8bT6bW8izD2ooywDSAo_Q_AXxfglNvP215gO-m0XPu-5aa-kzopu_BBViuAkHRYJN1kkHVK4l5m3WFZgXZzlVMdfG8LQJ-ciB19dNn9In21jc2GpenSczSCO0DhWvp8pcEQxlrow0HWGp26oI6YPzFJOOvrn5hXkMrck4a5nYzGeSm-c",
    live: true,
    cached: true
  },
  {
    title: "Music Distribution Service",
    tags: "Python, Django, AWS, React",
    description: "Large-scale music distribution service enabling independent artists to release music globally.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO0DnPl_ixJlI8w2-6BaJyMvmIhFLLxfaKd1qwS9w5fnplQZp1_AuqRZJT-ixs5uDhRTjPKf046ILDjr9Asedsf6DUySVKjHZ-z7c8LoAGxES1nrmkKiUfNwO5-pR_yjkRhneX_HqPckuYji8eN8eyuKni7vkGGQLC-GpED9U9IEJwleoWtE1JeTLmhmB62E0dCYkjh8Y9FtzLyEZ56yYtKm-T6-E-tW6oYzQapNq7qxU9G8FUHHc1gqV5Qc5pGECeOs39DSBqlXs",
    live: true,
    cached: false
  },
  {
    title: "Compliance & LMS",
    tags: "React, PNPM, REST API",
    description: "Cloud-based EHS software for managing training records, schedules, and online learning.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEXZ7Jxcla9nViuvcbkCpBmn5oopxEI_JNuJRL65PIBWmpOxEuhcwSYsabjph15tao1OThA1kzsVHVQ775BC4UFFpqsiQrI8-9rNKms4TvzRZEAM387BwxkDBt7Y5YKvafE1e3SsinZE18mcbONusRXRZxZ2hWZscFcrmQn7gbpwj7jwcMvxwhPtWuQhkr-GHm3iYJVLcb-6E7duwwD-5larHDarQBzYA_1vCMajky977xL127EhEYPwkp3w7IIuPfCb5gQBUFuTw",
    live: true,
    cached: false
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-display text-on-surface whitespace-nowrap"><span className="text-secondary">#</span>projects</h2>
        <div className="flex-1 h-px bg-outline-variant/30"></div>
        <a className="font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-widest" href="#">View all ~~&gt;</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="position-relative border border-outline-variant bg-surface-container flex flex-col group overflow-hidden"
          >
            <div className="overflow-hidden border-b border-outline-variant aspect-video">
              <img 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" 
                src={project.image}
              />
            </div>
            <div className="p-2 border-b border-outline-variant">
              <p className="text-on-surface-variant font-mono text-[10px] uppercase tracking-wider">{project.tags}</p>
            </div>
            <div className="p-4 flex-1 space-y-4">
              <h3 className="text-xl font-display font-medium text-on-surface">{project.title}</h3>
              <p className="text-on-surface-variant font-sans text-sm">{project.description}</p>
              <div className="flex gap-2">
                {project.live && (
                  <button className="px-4 py-2 border border-secondary text-secondary font-mono text-[10px] uppercase hover:bg-secondary/10 transition-colors cursor-pointer">
                    Live -&gt;
                  </button>
                )}
                {project.cached && (
                  <button className="px-4 py-2 border border-outline-variant text-on-surface-variant font-mono text-[10px] uppercase hover:bg-surface-container-highest transition-colors cursor-pointer text-nowrap">
                    Cached &gt;
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
