import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export const WordsPullUp: React.FC<WordsPullUpProps> = ({ text, className = "", showAsterisk = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, idx) => {
        const isLastWord = idx === words.length - 1;
        const isAsteriskWord = isLastWord && showAsterisk;

        return (
          <span key={idx} className="relative inline-block mr-[0.25em] overflow-hidden py-[0.1em] pr-[0.3em]">
            <motion.span
              variants={wordVariants}
              className="inline-block relative"
            >
              {word}
              {isAsteriskWord && (
                <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] select-none font-sans font-light">
                  *
                </span>
              )}
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
};
export default WordsPullUp;
