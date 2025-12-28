import { motion } from 'framer-motion';

interface Orb {
  id: number;
  size: number;
  x: number;
  y: number;
  color: string;
  duration: number;
  delay: number;
}

const generateOrbs = (): Orb[] => {
  const colors = [
    'rgba(251, 191, 36, 0.3)',  // amber
    'rgba(249, 115, 22, 0.25)', // orange
    'rgba(253, 186, 116, 0.2)', // light orange
    'rgba(254, 243, 199, 0.3)', // cream
  ];

  return Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: 200 + Math.random() * 300,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    duration: 15 + Math.random() * 10,
    delay: Math.random() * 5,
  }));
};

export const GlowingOrbs: React.FC = () => {
  const orbs = generateOrbs();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, 30, -20, 10, 0],
            y: [0, -20, 30, -10, 0],
            scale: [1, 1.1, 0.9, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};