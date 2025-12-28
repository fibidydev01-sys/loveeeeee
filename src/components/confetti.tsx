import { useCallback, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiProps {
  trigger: boolean;
  onComplete?: () => void;
}

export const Confetti: React.FC<ConfettiProps> = ({ trigger, onComplete }) => {
  const hasTriggered = useRef(false);

  const fireConfetti = useCallback(() => {
    const duration = 4000;
    const animationEnd = Date.now() + duration;

    // Golden hour colors! 🌅
    const colors = [
      '#FBBF24', // golden-400
      '#F59E0B', // golden-500
      '#F97316', // sunset-500
      '#FB923C', // sunset-400
      '#FDE68A', // golden-200
      '#FFFFFF', // white
    ];

    const frame = () => {
      // Left side
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: colors,
      });

      // Right side
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: colors,
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      } else {
        onComplete?.();
      }
    };

    // Initial big burst! 🎉
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { x: 0.5, y: 0.6 },
      colors: colors,
      startVelocity: 45,
      gravity: 1,
      scalar: 1.2,
    });

    // Start continuous animation
    frame();
  }, [onComplete]);

  useEffect(() => {
    if (trigger && !hasTriggered.current) {
      hasTriggered.current = true;
      fireConfetti();
    }
  }, [trigger, fireConfetti]);

  return null;
};