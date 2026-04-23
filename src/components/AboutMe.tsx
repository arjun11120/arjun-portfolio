import { motion } from 'motion/react';

const aboutImageSrc =
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=960&q=80';

export const AboutMe = () => {
  return (
    <section id="about-me" className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-display text-on-surface whitespace-nowrap"><span className="text-secondary">#</span>about-me</h2>
        <div className="flex-1 h-px bg-outline-variant/30"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center">
        <motion.div 
          className="flex-1 space-y-6"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-on-surface-variant font-sans leading-relaxed">
            Hello, i’m Arjun!
          </p>
          <p className="text-on-surface-variant font-sans leading-relaxed">
            I’m a Software Engineer with over 4 years of hands-on experience in full-stack development, currently based in Kochi, India. I specialize in building responsive, user-friendly web applications using React and Python.
          </p>
          <p className="text-on-surface-variant font-sans leading-relaxed">
            I have a strong background in Micro Frontend architecture, modular design, and DevOps practices. I'm passionate about collaborating with cross-functional teams to deliver high-quality software solutions that enhance user experiences.
          </p>
          <motion.button 
            whileHover={{ x: 5 }}
            className="px-6 py-3 border border-secondary text-secondary font-mono text-[10px] tracking-widest uppercase hover:bg-secondary/10 transition-all cursor-pointer"
          >
            Read more -&gt;
          </motion.button>
        </motion.div>

        <motion.div
          className="flex-1 relative w-full max-w-md mx-auto md:max-w-none md:mx-0"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-10 right-10 w-32 h-32 dot-pattern opacity-30" aria-hidden />
          <div className="relative z-10 border border-outline-variant bg-surface-container-low p-1 overflow-hidden shadow-lg shadow-black/20">
            <img
              alt="Dark-themed code on a display, complementing the portfolio aesthetic"
              className="grayscale hover:grayscale-0 transition-[filter] duration-700 w-full aspect-[4/5] object-cover object-center"
              src={aboutImageSrc}
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
