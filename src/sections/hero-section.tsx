import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { BirthdayCake, GlowingOrbs, SparkleParticles } from '@/components';

interface HeroSectionProps {
  name: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ name }) => {
  const scrollToNext = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 animate-gradient" />

      {/* Glowing orbs background */}
      <GlowingOrbs />

      {/* Sparkle particles */}
      <SparkleParticles count={25} />

      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(255,251,235,0.8)_100%)]" />

      {/* Decorative circles */}
      <motion.div
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full border border-amber-200/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full border border-orange-200/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">

        {/* Top badge with glow */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="relative">
            {/* Glow effect behind badge */}
            <div className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full scale-150" />
            <span className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-amber-200/50 shadow-lg shadow-amber-200/20">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span className="text-amber-700 font-medium tracking-wide">Happy Birthday</span>
              <Sparkles className="w-5 h-5 text-amber-500" />
            </span>
          </div>
        </motion.div>

        {/* Birthday Cake with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
            type: 'spring',
            stiffness: 100,
            damping: 15
          }}
          className="relative mb-6"
        >
          {/* Glow behind cake */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-300/30 to-orange-300/20 blur-3xl scale-150 rounded-full" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <BirthdayCake className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80" />
          </motion.div>
        </motion.div>

        {/* Name with premium gradient */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mb-6"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 bg-clip-text text-transparent">
            {name}
          </h1>
        </motion.div>

        {/* Subtitle with staggered animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="space-y-3 mb-10"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-xl md:text-2xl text-warm-600 font-light"
          >
            Di hari yang spesial ini,
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="text-xl md:text-2xl text-amber-600 font-medium"
          >
            ada seseorang yang berharap yang terbaik untukmu.
          </motion.p>
        </motion.div>

        {/* Decorative divider with animation */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <motion.div
            className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-amber-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="relative"
          >
            <div className="absolute inset-0 bg-amber-400/30 blur-md rounded-full scale-150" />
            <Sparkles className="relative w-6 h-6 text-amber-500" />
          </motion.div>
          <motion.div
            className="w-16 md:w-24 h-px bg-gradient-to-l from-transparent via-amber-400 to-amber-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator - bottom */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <motion.span
          className="text-xs font-medium tracking-[0.2em] uppercase text-amber-600/60 group-hover:text-amber-600 transition-colors"
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <div className="absolute inset-0 bg-amber-400/20 blur-md rounded-full scale-150" />
          <ChevronDown className="relative w-6 h-6 text-amber-500/60 group-hover:text-amber-500 transition-colors" />
        </motion.div>
      </motion.button>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-50 to-transparent pointer-events-none" />
    </section>
  );
};