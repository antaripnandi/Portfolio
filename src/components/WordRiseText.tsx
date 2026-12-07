import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

type TextElement = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';

interface WordRiseTextProps {
  text: string;
  className?: string;
  as?: TextElement;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}

/**
 * Splits text into masked word slots so each word rises smoothly from its own bottom edge.
 */
export const WordRiseText: React.FC<WordRiseTextProps> = ({
  text,
  className = '',
  as = 'p',
  delay = 0,
  stagger = 0.035,
  duration = 0.65,
  once = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once, amount: 'some' });
  const Tag = as as React.ElementType;
  const words = text.trim().split(/\s+/).filter(Boolean);

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '115%', opacity: 0.001 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0.001 }}
              transition={{
                duration,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};
