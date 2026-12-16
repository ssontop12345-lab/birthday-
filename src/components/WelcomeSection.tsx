import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WELCOME_CONTENT } from '../data/content';

interface WelcomeSectionProps {
  onStart: () => void;
}

export function WelcomeSection({ onStart }: WelcomeSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="scroll-mt-14 relative z-10 min-h-[100svh] flex flex-col items-center justify-center px-5 py-16 sm:py-24 text-center"
    >
      <div className="w-full max-w-xl mx-auto">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm text-[#8e6c79] mb-4"
        >
          {WELCOME_CONTENT.kicker}
        </motion.p>

        <motion.h1
          id="welcome-heading"
          dir="ltr"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-6xl sm:text-7xl font-medium tracking-[0.22em] text-[#2f1c24] mb-3"
        >
          {WELCOME_CONTENT.title}
        </motion.h1>

        <motion.p
          dir="ltr"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="font-editorial italic text-xl sm:text-2xl text-[#963c58] mb-8"
        >
          {WELCOME_CONTENT.subtitle}
        </motion.p>

        <div
          className="mx-auto mb-9 h-px w-20 bg-gradient-to-r from-transparent via-[#b9916a]/60 to-transparent"
          aria-hidden="true"
        />

        <div className="space-y-4 text-base sm:text-[17px] leading-[1.9] text-[#3f2832] max-w-md mx-auto mb-11">
          {WELCOME_CONTENT.lines.map((line, index) => (
            <motion.p
              key={line}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : 0.22 + index * 0.11,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: shouldReduceMotion ? 0 : 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-full bg-[#b85472] hover:bg-[#963c58] active:scale-[0.98] text-white text-sm sm:text-base font-medium shadow-[0_12px_28px_-12px_rgba(150,60,88,0.55)] transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdf6f8]"
          >
            <span>{WELCOME_CONTENT.ctaLabel}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
