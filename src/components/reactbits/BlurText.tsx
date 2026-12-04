import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stepDelay?: number;
  immediate?: boolean;
}

export function BlurText({
  text,
  className = '',
  delay = 0.08,
  stepDelay = 0.032,
  immediate = false,
}: BlurTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const isVisible = immediate || inView;

  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block mr-[0.27em] last:mr-0"
          initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
          animate={
            isVisible
              ? { opacity: 1, filter: 'blur(0px)', y: 0 }
              : { opacity: 0, filter: 'blur(8px)', y: 8 }
          }
          transition={{
            duration: 0.45,
            delay: delay + idx * stepDelay,
            ease: [0.16, 1, 0.3, 1],
          }}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
