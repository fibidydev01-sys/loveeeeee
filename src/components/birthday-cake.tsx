import { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';

interface BirthdayCakeProps {
  className?: string;
}

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ className }) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch('/animation.json')
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch((error) => console.error('Error loading animation:', error));
  }, []);

  if (!animationData) {
    return null; // Loading state
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className={className}
    >
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        style={{ width: '100%', height: '100%' }}
      />
    </motion.div>
  );
};