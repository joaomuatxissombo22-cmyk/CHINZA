import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';
import { DynamicMotionTitle } from './DynamicMotionTitle';

interface PageHeroProps {
  kicker: string;
  title?: string;
  rotatingTitles?: string[];
  subtitle: string;
  image: string;
  imageAlt: string;
  action?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  title,
  rotatingTitles,
  subtitle,
  image,
  imageAlt,
  action,
}) => {
  const { t } = useLanguage();
  const titlesList = rotatingTitles && rotatingTitles.length > 0 ? rotatingTitles : [title || ''];
  const [isPaused, setIsPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const effectivePaused = isPaused || manualPause;

  return (
    <section
      className="relative bg-[#0B1728] text-white overflow-hidden border-b border-white/10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.04, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <SafeImage
            src={image}
            alt={imageAlt}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1728]/95 via-[#0B1728]/82 to-[#0B1728]/50"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              {kicker}
            </p>
            {titlesList.length > 1 && (
              <div className="hidden sm:flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setManualPause((prev) => !prev)}
                  aria-label={manualPause ? t('Retomar', 'Resume') : t('Pausar', 'Pause')}
                  className="w-6 h-6 border border-white/20 bg-[#0B1728]/60 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {manualPause ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                </button>
              </div>
            )}
          </div>

          <div className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance] leading-[1.1]">
            <DynamicMotionTitle texts={titlesList} mode="slider" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl"
          >
            {subtitle}
          </motion.p>
        </div>

        {action && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0"
          >
            {action}
          </motion.div>
        )}
      </div>

      {titlesList.length > 1 && !effectivePaused && (
        <motion.div
          key="hero-progress-ticker"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C6A15B]"
          aria-hidden="true"
        />
      )}
    </section>
  );
};
