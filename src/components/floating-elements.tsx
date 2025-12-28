import { useState } from 'react';
import { motion } from 'framer-motion';

interface FloatItem {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const generateFloats = (count: number): FloatItem[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 8 + Math.random() * 16,
    duration: 15 + Math.random() * 10,
    delay: Math.random() * 5,
    opacity: 0.1 + Math.random() * 0.15,
  }));
};

interface FloatingElementsProps {
  count?: number;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({ count = 12 }) => {
  const [items] = useState<FloatItem[]>(() => generateFloats(count));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-amber-400"
          style={{
            left: `${item.x}%`,
            fontSize: item.size,
            opacity: item.opacity,
          }}
          animate={{
            y: [typeof window !== 'undefined' ? window.innerHeight + 100 : 1000, -100],
            rotate: [0, 360],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ✦
        </motion.div>
      ))}
    </div>
  );
};