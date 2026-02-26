import React, { useRef, useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LiquidTextProps {
  text: string;
  className?: string;
  viscosity?: number; // 0 to 1
  intensity?: number; // 0 to 1
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export const LiquidText: React.FC<LiquidTextProps> = ({
  text,
  className,
  viscosity = 0.5,
  intensity = 0.5,
  as: Component = 'span'
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Spring config based on viscosity
  const springConfig = {
    stiffness: 100 + (1 - viscosity) * 400,
    damping: 10 + viscosity * 40,
    mass: 1 + viscosity * 2
  };

  return (
    <Component
      ref={containerRef}
      className={cn("inline-flex flex-wrap liquid-target", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={(e) => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
          });
        }
      }}
    >
      {text.split('').map((char, i) => (
        <Character
          key={i}
          char={char}
          index={i}
          mousePos={mousePos}
          isHovered={isHovered}
          springConfig={springConfig}
          intensity={intensity}
          containerRef={containerRef}
        />
      ))}
    </Component>
  );
};

interface CharacterProps {
  char: string;
  index: number;
  mousePos: { x: number; y: number };
  isHovered: boolean;
  springConfig: any;
  intensity: number;
  containerRef: React.RefObject<HTMLSpanElement>;
}

const Character: React.FC<CharacterProps> = ({
  char,
  index,
  mousePos,
  isHovered,
  springConfig,
  intensity,
  containerRef
}) => {
  const charRef = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);
  const rotate = useSpring(0, springConfig);

  useEffect(() => {
    if (!isHovered) {
      x.set(0);
      y.set(0);
      scale.set(1);
      rotate.set(0);
      return;
    }

    if (charRef.current && containerRef.current) {
      const rect = charRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      
      const charCenterX = rect.left + rect.width / 2 - containerRect.left;
      const charCenterY = rect.top + rect.height / 2 - containerRect.top;

      const dx = mousePos.x - charCenterX;
      const dy = mousePos.y - charCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      const maxDist = 150;
      if (distance < maxDist) {
        const power = (1 - distance / maxDist) * intensity;
        
        // Liquid behavior: attract slightly then repel or warp
        // For "liquid" feel, let's make them stretch towards the mouse
        x.set(dx * power * 0.5);
        y.set(dy * power * 0.5);
        scale.set(1 + power * 0.2);
        rotate.set(dx * power * 0.1);
      } else {
        x.set(0);
        y.set(0);
        scale.set(1);
        rotate.set(0);
      }
    }
  }, [mousePos, isHovered, intensity]);

  return (
    <motion.span
      ref={charRef}
      style={{ x, y, scale, rotate, display: 'inline-block', whiteSpace: 'pre' }}
      className="select-none"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};
