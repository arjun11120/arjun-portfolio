import { motion } from 'motion/react';

const contentVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-64px)] flex flex-col md:flex-row items-center gap-12 py-16 overflow-hidden"
    >
      <motion.div
        className="flex-1 space-y-8"
        variants={contentVariants}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={fadeUp}
          className="text-5xl md:text-6xl font-bold leading-tight font-display"
        >
          Arjun is a{' '}
          <span className="text-secondary ">software engineer</span> and{' '}
          <span className="text-secondary ">full-stack developer</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="text-on-surface-variant text-lg max-w-lg font-sans"
        >
          He crafts responsive and user-friendly web applications with over 4 years of hands-on
          experience.
        </motion.p>
        <motion.div variants={fadeUp}>
          <motion.button
            whileHover={{ scale: 1.04, borderColor: 'rgba(240, 176, 255, 0.85)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-6 py-3 border border-secondary text-secondary font-mono text-sm tracking-widest hover:bg-secondary/10 transition-colors uppercase cursor-site"
          >
            Contact me !!
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex-1 relative w-full max-w-md md:max-w-none"
        initial={{ opacity: 0, x: 48 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute -top-10 -left-10 w-24 h-24 dot-pattern z-0 opacity-40"
          aria-hidden
          animate={{ opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="relative z-10 border border-outline-variant bg-surface-container-low p-1 overflow-hidden"
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <motion.div
            className="origin-center"
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              alt="Arjun"
              className="grayscale hover:grayscale-0 transition-[filter] duration-700 aspect-square object-cover w-full block cursor-site"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCKBmfF9_slzz6ybXOPqsQTunPkHqk9opKStr8cAcP1xqCwBixV1NZudQiU1D5wBAFvIJu_JswNOnHzGnlJbFo1OKtigdM25DQnLL0-8lDyhyBUF8H--fscvThkR1FDP0-rzJqX3NMxRsI1nf9nqqZbBIrryWn7b2zdXh-S1hi6U_GwDczNuiedAw2OhfgooYcLlQ4ykbwSHgDC-h7ynSIVY6f42PvQ5VI2nXPRXgTwM92lq4WnAUcB99CbN6Uqv8rhAWLxD2lYzo"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </motion.div>
        <motion.div
          className="absolute z-20 -bottom-6 -right-6 flex items-center gap-4 bg-background border border-outline-variant p-3 shadow-2xl max-w-[min(100%,280px)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="w-4 h-4 bg-secondary shrink-0"
            animate={{ scale: [1, 1.15, 1], opacity: [1, 0.75, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="font-mono text-xs text-on-surface-variant">
            Currently working on <strong className="text-on-surface">Portfolio</strong>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};
