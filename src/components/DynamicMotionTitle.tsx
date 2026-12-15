import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DynamicMotionTitleProps {
  texts: string[];
  mode?: 'slider' | 'marquee' | 'typing';
  className?: string;
}

export const DynamicMotionTitle: React.FC<DynamicMotionTitleProps> = ({
  texts,
  mode = 'slider',
  className = '',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1 || mode === 'marquee') return;
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [texts.length, mode]);

  const currentText = texts[index % texts.length] || '';

  if (mode === 'marquee') {
    return (
      <div className={`overflow-hidden whitespace-nowrap py-1.5 ${className}`}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="inline-flex items-center gap-8 font-bold tracking-wider"
        >
          {texts.concat(texts).map((txt, i) => (
            <React.Fragment key={i}>
              <span>{txt}</span>
              <span className="text-[#C6A15B]">✦</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden relative ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentText}
          initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {currentText}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};
