import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
}

export const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({ segments, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04, // slightly faster stagger since headings can be long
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

  // Flatten the segments into individual words with their respective styles
  const allWords = segments.flatMap((segment) => {
    // Split by spaces but filter out empty strings
    return segment.text.split(" ").filter(w => w !== "").map((word) => ({
      word,
      className: segment.className || "",
    }));
  });

  return (
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {allWords.map((item, idx) => {
        return (
          <span key={idx} className="relative inline-block mr-[0.25em] overflow-hidden py-[0.1em]">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${item.className}`}
            >
              {item.word}
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
};
export default WordsPullUpMultiStyle;
