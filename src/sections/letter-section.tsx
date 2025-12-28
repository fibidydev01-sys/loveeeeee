import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles } from 'lucide-react';
import { Confetti } from '@/components';

interface LetterSectionProps {
  letterContent: string;
  from: string;
}

export const LetterSection: React.FC<LetterSectionProps> = ({ letterContent, from }) => {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const openLetter = () => {
    if (!isOpened) {
      setShowConfetti(true);
      setIsOpened(true);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-24 px-6 relative">
      <Confetti trigger={showConfetti} />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 via-orange-50/50 to-amber-50/80 pointer-events-none" />

      <div className="w-full max-w-lg mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* ==================== ENVELOPE ==================== */
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-amber-600 text-lg mb-10 font-medium text-center"
              >
                Ada sesuatu untukmu...
              </motion.p>

              <motion.button
                onClick={openLetter}
                className="relative cursor-pointer group"
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-72 sm:w-80 h-48 sm:h-52 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-amber-200 rounded-2xl shadow-2xl border border-amber-200/50" />
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1/2 origin-top"
                    style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
                    animate={{ rotateX: [0, 3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <div className="w-full h-full bg-gradient-to-b from-amber-200 to-amber-100 rounded-t-2xl" />
                  </motion.div>
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg glow-golden">
                      <Heart className="w-8 h-8 text-white fill-white" />
                    </div>
                  </motion.div>
                  <div className="absolute bottom-5 left-0 right-0 text-center">
                    <span className="font-display text-xl text-amber-700 italic">Untukmu</span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-amber-300/0 group-hover:bg-amber-300/20 transition-all duration-300" />
              </motion.button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 text-amber-500/80 text-sm flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Ketuk untuk membuka</span>
                <Sparkles className="w-4 h-4" />
              </motion.p>
            </motion.div>
          ) : (
            /* ==================== LETTER CONTENT ==================== */
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.9, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
              className="w-full"
            >
              {/* Card dengan padding paksa pakai style */}
              <div
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                style={{ padding: 0 }}
              >

                {/* === HEADER === */}
                <div
                  className="bg-gradient-to-b from-amber-50 to-white"
                  style={{ padding: '40px 48px 24px 48px' }}
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className="w-14 h-14 mb-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg"
                    >
                      <Mail className="w-7 h-7 text-white" />
                    </motion.div>
                    <h2 className="font-display text-3xl text-amber-600 italic">
                      Untukmu Hayaa...
                    </h2>
                  </div>
                </div>

                {/* === BODY === */}
                <div style={{ padding: '32px 48px' }}>
                  <div className="space-y-5">
                    {letterContent.split('\n\n').map((paragraph, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        className="text-warm-700 leading-relaxed text-base"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>
                </div>

                {/* === FOOTER === */}
                <div
                  className="bg-gradient-to-t from-amber-50 to-white border-t border-amber-100"
                  style={{ padding: '24px 48px 40px 48px' }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-right"
                  >
                    <p className="text-amber-500 text-sm mb-2">
                      Dengan penuh harapan,
                    </p>
                    <p className="font-display text-2xl text-amber-600 italic">
                      {from}
                    </p>
                  </motion.div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};