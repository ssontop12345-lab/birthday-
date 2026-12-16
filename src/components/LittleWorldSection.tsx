import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const LITTLE_WORLD_IMAGE_SRC =
  '/assets/aistudio/file_0000000066288210813a84d653a0e8ff_6e0fbedb.png';

const FRAME_STARS = [
  { id: 'ls1', top: '-14px', right: '10%', size: 14, delay: 0 },
  { id: 'ls2', top: '18%', left: '-16px', size: 11, delay: 0.9 },
  { id: 'ls3', bottom: '16%', right: '-16px', size: 12, delay: 1.5 },
  { id: 'ls4', bottom: '-14px', left: '14%', size: 13, delay: 0.5 },
];

export function LittleWorldSection() {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="little-world"
      aria-labelledby="little-world-heading"
      className="relative z-10 py-20 sm:py-28 px-5 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-9 sm:mb-11"
        >
          <p className="text-xs sm:text-sm text-[#8e6c79] mb-2">
            تفاصيل تشبهج
          </p>
          <h2
            id="little-world-heading"
            dir="ltr"
            className="font-editorial italic text-3xl sm:text-5xl font-medium text-[#2f1c24] tracking-wide"
          >
            Juman&apos;s Little World
          </h2>
          <div
            className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#b9916a]/60 to-transparent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Integrated Art Piece Container */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[34rem]"
        >
          {/* Soft blush aura behind artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 sm:-inset-10 rounded-[2.5rem] blur-2xl opacity-75"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(236, 178, 198, 0.48) 0%, rgba(247, 224, 232, 0.28) 55%, rgba(253, 246, 248, 0) 80%)',
            }}
          />

          {/* Subtle champagne shimmer stars around the frame */}
          {FRAME_STARS.map((star) => (
            <motion.svg
              key={star.id}
              aria-hidden="true"
              viewBox="0 0 24 24"
              width={star.size}
              height={star.size}
              style={{
                top: star.top,
                right: star.right,
                bottom: star.bottom,
                left: star.left,
              }}
              className="pointer-events-none absolute text-[#c89f78]/75 z-20"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [0.35, 0.9, 0.35],
                      scale: [0.9, 1.12, 0.9],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 3.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: star.delay,
                    }
              }
              fill="currentColor"
            >
              <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
            </motion.svg>
          ))}

          <figure className="relative z-10 rounded-[1.75rem] p-2 sm:p-3 bg-gradient-to-b from-[#fffbfd]/90 via-[#f9ebf0]/80 to-[#fffbfd]/90 border border-[#b9916a]/30 shadow-[0_24px_60px_-26px_rgba(150,60,88,0.34)]">
            <div className="relative rounded-[1.35rem] overflow-hidden bg-[#f8e7ee]">
              {!imageError ? (
                <>
                  <img
                    src={LITTLE_WORLD_IMAGE_SRC}
                    alt="Juman's Little World — لوحة وردية خاصة بعيد ميلاد جمان"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="block w-full h-auto select-none"
                  />
                  {/* Softest edge feathering so the artwork blends seamlessly into the blush frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[inset_0_0_22px_4px_rgba(250,240,244,0.38)] ring-1 ring-inset ring-[#b85472]/10"
                  />
                </>
              ) : (
                <div className="py-20 px-6 text-center text-sm text-[#6b4b58]">
                  Juman&apos;s Little World
                </div>
              )}
            </div>
          </figure>
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-sm sm:text-base text-[#5d3f4c]"
        >
          تفاصيل وردية ناعمة... تشبه هدوءج وذوقج 🎀
        </motion.p>
      </div>
    </section>
  );
}
