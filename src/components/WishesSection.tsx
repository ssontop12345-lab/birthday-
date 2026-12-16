import { motion, useReducedMotion } from 'motion/react';
import { WISHES_CONTENT } from '../data/content';

const ARABIC_NUMERALS = ['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦', '٠٧', '٠٨'];

export function WishesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="scroll-mt-14 relative z-10 py-20 sm:py-28 px-5"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p
            dir="ltr"
            className="font-editorial italic text-2xl sm:text-3xl text-[#963c58] mb-2"
          >
            {WISHES_CONTENT.englishTitle}
          </p>
          <h2
            id="wishes-heading"
            className="text-2xl sm:text-4xl font-semibold text-[#2f1c24] text-balance"
          >
            {WISHES_CONTENT.arabicTitle}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {WISHES_CONTENT.items.map((wish, index) => (
            <motion.article
              key={wish}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl bg-[#fffbfd] border border-[#b85472]/14 px-6 py-5 sm:py-6 flex items-baseline gap-4 shadow-[0_10px_28px_-24px_rgba(150,60,88,0.22)]"
            >
              <span className="font-editorial text-lg font-medium text-[#b9916a] shrink-0">
                {ARABIC_NUMERALS[index] ?? String(index + 1)}
              </span>
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#352029]">
                {wish}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
