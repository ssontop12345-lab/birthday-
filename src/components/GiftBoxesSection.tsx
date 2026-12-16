import { useState } from 'react';
import { Check, Gift } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GIFTS_CONTENT, type GiftBoxContent } from '../data/content';
import { triggerGiftSparkle } from '../utils/celebration';
import { loadOpenedGiftIds, markGiftOpened } from '../utils/storage';

const VARIANT_PALETTES: Record<
  GiftBoxContent['variant'],
  {
    boxBody: string;
    boxLid: string;
    ribbon: string;
    stroke: string;
    cardTint: string;
  }
> = {
  'satin-blush': {
    boxBody: '#F8DCE5',
    boxLid: '#F1C7D5',
    ribbon: '#B85472',
    stroke: '#D28CA2',
    cardTint: 'bg-[#fffbfd]',
  },
  'pearl-champagne': {
    boxBody: '#F7EFEA',
    boxLid: '#EFE0D6',
    ribbon: '#B9916A',
    stroke: '#CFAF90',
    cardTint: 'bg-[#fffcfa]',
  },
  'dusty-rose': {
    boxBody: '#EFD3DE',
    boxLid: '#E3B9C9',
    ribbon: '#963C58',
    stroke: '#BE7A92',
    cardTint: 'bg-[#fdf8fa]',
  },
};

export function GiftBoxesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [openedIds, setOpenedIds] = useState<string[]>(() => loadOpenedGiftIds());

  const handleOpenGift = (giftId: string) => {
    const alreadyOpened = openedIds.includes(giftId);
    if (!alreadyOpened) {
      setOpenedIds((prev) => markGiftOpened(prev, giftId));
      triggerGiftSparkle();
    }
  };

  return (
    <section
      id="gifts"
      aria-labelledby="gifts-heading"
      className="scroll-mt-14 relative z-10 py-20 sm:py-28 px-5"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <h2
            id="gifts-heading"
            className="text-2xl sm:text-4xl font-semibold text-[#2f1c24] mb-4 text-balance"
          >
            {GIFTS_CONTENT.title}
          </h2>

          <div className="space-y-2 text-base sm:text-[17px] leading-relaxed text-[#5d3f4c] mb-4">
            {GIFTS_CONTENT.subtitleLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <p
            data-testid="gifts-progress"
            className="text-xs font-medium text-[#8e6c79]"
          >
            تم فتح {openedIds.length} من {GIFTS_CONTENT.boxes.length} هدايا
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {GIFTS_CONTENT.boxes.map((box, index) => {
            const isOpened = openedIds.includes(box.id);
            const palette = VARIANT_PALETTES[box.variant];

            return (
              <motion.article
                key={box.id}
                data-testid={`gift-card-${box.id}`}
                data-opened={isOpened ? 'true' : 'false'}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-3xl border transition-colors duration-300 p-6 sm:p-7 ${
                  palette.cardTint
                } ${
                  isOpened
                    ? 'border-[#b85472]/30 shadow-[0_18px_45px_-28px_rgba(150,60,88,0.28)]'
                    : 'border-[#b85472]/15 shadow-[0_12px_32px_-24px_rgba(150,60,88,0.22)]'
                }`}
              >
                {/* Header Metadata (Unboxed typography) */}
                <div className="flex items-center justify-between gap-2 text-xs text-[#8e6c79] mb-4">
                  <span>هدية {box.numberLabel}</span>
                  {isOpened ? (
                    <span className="inline-flex items-center gap-1 font-medium text-[#963c58]">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{GIFTS_CONTENT.openedLabel}</span>
                    </span>
                  ) : (
                    <span>مغلقة</span>
                  )}
                </div>

                {/* Interactive Gift Box Button */}
                <button
                  type="button"
                  onClick={() => handleOpenGift(box.id)}
                  aria-expanded={isOpened}
                  aria-label={
                    isOpened
                      ? `${box.title} — تم فتح الهدية`
                      : `افتحي هدية ${box.title}`
                  }
                  className="w-full flex flex-col items-center text-center py-3 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472]/50 group"
                >
                  {/* Animated Gift Box SVG */}
                  <motion.div
                    whileHover={
                      shouldReduceMotion || isOpened
                        ? undefined
                        : { y: -4, rotate: -1.5 }
                    }
                    whileTap={
                      shouldReduceMotion ? undefined : { scale: 0.96 }
                    }
                    transition={{ duration: 0.2 }}
                    className="mb-4"
                  >
                    <svg
                      viewBox="0 0 140 124"
                      className="w-32 h-28 overflow-visible"
                      aria-hidden="true"
                    >
                      {/* Shadow */}
                      <ellipse
                        cx="70"
                        cy="112"
                        rx="44"
                        ry="6"
                        fill="rgba(150, 60, 88, 0.1)"
                      />

                      {/* Inner glow when opened */}
                      {isOpened && (
                        <ellipse
                          cx="70"
                          cy="58"
                          rx="34"
                          ry="16"
                          fill="rgba(235, 165, 188, 0.32)"
                        />
                      )}

                      {/* Box Base */}
                      <rect
                        x="28"
                        y="56"
                        width="84"
                        height="52"
                        rx="10"
                        fill={palette.boxBody}
                        stroke={palette.stroke}
                        strokeWidth="1.4"
                      />
                      {/* Vertical Satin Ribbon on Base */}
                      <rect
                        x="63"
                        y="56"
                        width="14"
                        height="52"
                        fill={palette.ribbon}
                        fillOpacity="0.88"
                      />

                      {/* Box Lid (Lifts and tilts open when opened) */}
                      <motion.g
                        animate={
                          isOpened
                            ? { y: -16, x: -6, rotate: -12 }
                            : { y: 0, x: 0, rotate: 0 }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 180,
                          damping: 16,
                        }}
                        style={{ originX: '28px', originY: '56px' }}
                      >
                        <rect
                          x="22"
                          y="40"
                          width="96"
                          height="20"
                          rx="7"
                          fill={palette.boxLid}
                          stroke={palette.stroke}
                          strokeWidth="1.4"
                        />
                        {/* Lid Ribbon */}
                        <rect
                          x="63"
                          y="40"
                          width="14"
                          height="20"
                          fill={palette.ribbon}
                        />
                        {/* Satin Bow Loops */}
                        <path
                          d="M70 40 C58 24 44 26 46 36 C48 42 60 41 70 40 Z"
                          fill={palette.ribbon}
                          fillOpacity="0.92"
                        />
                        <path
                          d="M70 40 C82 24 96 26 94 36 C92 42 80 41 70 40 Z"
                          fill={palette.ribbon}
                          fillOpacity="0.92"
                        />
                        <circle cx="70" cy="39" r="4" fill="#FFFBFD" />
                      </motion.g>
                    </svg>
                  </motion.div>

                  <h3 className="text-xl font-semibold text-[#2f1c24] mb-1.5">
                    {box.title}
                  </h3>

                  {!isOpened && (
                    <span className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 text-xs font-medium text-[#963c58] group-hover:text-[#7c2c46] transition-colors">
                      <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{GIFTS_CONTENT.openPrompt}</span>
                    </span>
                  )}
                </button>

                {/* Revealed Message Inside Card */}
                <AnimatePresence initial={false}>
                  {isOpened && (
                    <motion.div
                      data-testid={`gift-message-${box.id}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 pt-5 border-t border-[#b85472]/14 space-y-2.5 text-[15px] leading-[1.85] text-[#3f2832] text-center"
                    >
                      {box.messageLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
