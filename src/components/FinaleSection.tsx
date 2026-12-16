import { ArrowUp, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FINALE_CONTENT } from '../data/content';
import { triggerFinaleShimmer } from '../utils/celebration';

interface FinaleSectionProps {
  onReplayFromTop: () => void;
}

export function FinaleSection({ onReplayFromTop }: FinaleSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer
      id="finale"
      aria-labelledby="finale-heading"
      className="relative z-10 py-24 sm:py-32 px-5 text-center"
    >
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="mx-auto mb-8 h-px w-20 bg-gradient-to-r from-transparent via-[#b9916a]/60 to-transparent"
            aria-hidden="true"
          />

          <h2 id="finale-heading" className="sr-only">
            ختام تجربة عيد ميلاد جمان
          </h2>

          <div className="space-y-4 text-base sm:text-lg leading-[1.9] text-[#352029] mb-8">
            {FINALE_CONTENT.lines.map((line, index) => (
              <p
                key={line}
                className={
                  index === 0 ? 'text-2xl sm:text-3xl font-semibold text-[#2f1c24]' : ''
                }
              >
                {line}
              </p>
            ))}
          </div>

          <p
            dir="ltr"
            className="font-editorial italic text-2xl sm:text-3xl text-[#963c58] mb-10"
          >
            {FINALE_CONTENT.englishSignOff}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button
              type="button"
              onClick={onReplayFromTop}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#b85472] hover:bg-[#963c58] active:scale-[0.98] text-white text-sm font-medium shadow-[0_12px_28px_-14px_rgba(150,60,88,0.55)] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472] focus-visible:ring-offset-2"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>{FINALE_CONTENT.replayButtonLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerFinaleShimmer()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#fffbfd] hover:bg-[#faf0f4] border border-[#b85472]/25 text-[#6b4b58] hover:text-[#2f1c24] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472]/40"
            >
              <Sparkles className="w-4 h-4 text-[#b9916a]" aria-hidden="true" />
              <span>{FINALE_CONTENT.celebrateAgainLabel}</span>
            </button>
          </div>

          <p dir="ltr" className="font-editorial text-sm text-[#8e6c79]">
            {FINALE_CONTENT.signature}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
