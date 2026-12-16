import { motion, useReducedMotion } from 'motion/react';
import { LETTER_CONTENT } from '../data/content';

export function LetterSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="scroll-mt-14 relative z-10 py-24 sm:py-32 px-5 bg-[#f5e7ed]/75 border-y border-[#b85472]/12"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <p className="text-xs sm:text-sm text-[#8e6c79] mb-2">
            {LETTER_CONTENT.kicker}
          </p>
          <h2
            id="letter-heading"
            dir="ltr"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2f1c24]"
          >
            {LETTER_CONTENT.englishTitle}
          </h2>
        </motion.div>

        <article className="rounded-3xl bg-[#fffbfd] border border-[#b9916a]/30 px-6 py-9 sm:px-12 sm:py-12 shadow-[0_20px_50px_-30px_rgba(150,60,88,0.28)]">
          <div className="space-y-6 text-base sm:text-[17px] leading-[1.95] text-[#352029]">
            {LETTER_CONTENT.paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`whitespace-pre-line ${
                  index === 0 ? 'text-xl font-semibold text-[#963c58]' : ''
                }`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
