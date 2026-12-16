import { motion, useReducedMotion } from 'motion/react';
import { COUNTDOWN_CONTENT } from '../data/content';
import {
  formatBaghdadUnlockLabel,
  formatTwoDigits,
  type CountdownBreakdown,
} from '../utils/countdown';

interface CountdownGateProps {
  countdown: CountdownBreakdown;
}

export function CountdownGate({ countdown }: CountdownGateProps) {
  const shouldReduceMotion = useReducedMotion();

  const units = [
    { key: 'days', value: countdown.days, label: COUNTDOWN_CONTENT.labels.days },
    { key: 'hours', value: countdown.hours, label: COUNTDOWN_CONTENT.labels.hours },
    {
      key: 'minutes',
      value: countdown.minutes,
      label: COUNTDOWN_CONTENT.labels.minutes,
    },
    {
      key: 'seconds',
      value: countdown.seconds,
      label: COUNTDOWN_CONTENT.labels.seconds,
    },
  ];

  return (
    <motion.main
      data-testid="countdown-gate"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 min-h-[100svh] flex flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-xl mx-auto">
        {/* Delicate satin ribbon mark */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            width="52"
            height="32"
            viewBox="0 0 52 32"
            fill="none"
            className="text-[#b85472]"
          >
            <path
              d="M26 16C20 8 8 6 7 13C6 19 17 20 26 16ZM26 16C32 8 44 6 45 13C46 19 35 20 26 16Z"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="rgba(227, 154, 176, 0.16)"
            />
            <path
              d="M26 16L19 28M26 16L33 28"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="26" cy="16" r="2.4" fill="#b9916a" />
          </svg>
        </motion.div>

        <p className="text-xs tracking-wide text-[#8e6c79] mb-3">
          {COUNTDOWN_CONTENT.kicker}
        </p>

        <h1
          dir="ltr"
          className="font-editorial text-5xl sm:text-6xl font-medium tracking-[0.22em] text-[#2f1c24] mb-8"
        >
          {COUNTDOWN_CONTENT.brand}
        </h1>

        {/* Poetic teaser lines */}
        <div className="space-y-3 mb-10 text-base sm:text-lg leading-relaxed text-[#4f3440] max-w-md mx-auto">
          {COUNTDOWN_CONTENT.lines.map((line, idx) => (
            <motion.p
              key={line}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Countdown Matrix (LTR order so Days -> Hours -> Minutes -> Seconds reads naturally) */}
        <section
          aria-label="العد التنازلي لفتح الهدية"
          dir="ltr"
          className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto mb-8"
        >
          {units.map((unit) => (
            <div
              key={unit.key}
              className="rounded-2xl bg-[#fffbfd]/90 border border-[#b85472]/16 px-2 py-4 sm:py-5 shadow-[0_10px_30px_-18px_rgba(150,60,88,0.22)]"
            >
              <div
                data-testid={`countdown-${unit.key}`}
                className="font-editorial tabular-nums text-3xl sm:text-4xl font-semibold text-[#2f1c24] leading-none mb-1.5"
              >
                {formatTwoDigits(unit.value)}
              </div>
              <div
                dir="rtl"
                className="text-xs sm:text-[13px] font-medium text-[#7e5b69]"
              >
                {unit.label}
              </div>
            </div>
          ))}
        </section>

        {/* Quiet unboxed date metadata */}
        <div className="flex flex-col items-center gap-2 text-xs text-[#8e6c79]">
          <span className="h-px w-16 bg-[#b9916a]/40" aria-hidden="true" />
          <p className="pt-1">{formatBaghdadUnlockLabel()}</p>
        </div>
      </div>
    </motion.main>
  );
}
