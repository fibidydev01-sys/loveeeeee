import { useState } from 'react';
import { cn } from '@/lib/utils';

interface MeteorsProps {
  number?: number;
  className?: string;
}

interface MeteorStyle {
  top: string;
  left: string;
  animationDelay: string;
  animationDuration: string;
}

const generateMeteors = (count: number): MeteorStyle[] => {
  return Array.from({ length: count }, () => ({
    top: '-5%',
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 2}s`,
    animationDuration: `${Math.random() * 3 + 2}s`,
  }));
};

export const Meteors: React.FC<MeteorsProps> = ({ number = 20, className }) => {
  const [meteors] = useState<MeteorStyle[]>(() => generateMeteors(number));

  return (
    <>
      {meteors.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(
            'pointer-events-none absolute h-0.5 w-0.5 rotate-[215deg] rounded-full',
            'bg-amber-300 shadow-[0_0_0_1px_#fbbf2420]',
            'animate-meteor',
            className
          )}
        >
          {/* Meteor tail */}
          <div className="pointer-events-none absolute top-1/2 -z-10 h-px w-[50px] -translate-y-1/2 bg-gradient-to-r from-amber-300 to-transparent" />
        </span>
      ))}
    </>
  );
};