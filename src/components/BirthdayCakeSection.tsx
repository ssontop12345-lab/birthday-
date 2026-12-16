import { useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CELEBRATION_CONTENT } from '../data/content';
import { triggerSoftCelebration } from '../utils/celebration';
import { loadCandlesBlown, saveCandlesBlown } from '../utils/storage';

export function BirthdayCakeSection() {
  const shouldReduceMotion = useReducedMotion();
  const [candlesBlown, setCandlesBlown] = useState<boolean>(() =>
    loadCandlesBlown(),
  );
  const [smokeKey, setSmokeKey] = useState(0);

  const handleBlowCandles = () => {
    if (!candlesBlown) {
      setCandlesBlown(true);
      setSmokeKey((prev) => prev + 1);
      saveCandlesBlown(true);
      triggerSoftCelebration(0.55);
    }
  };

  const handleRelight = () => {
    setCandlesBlown(false);
    saveCandlesBlown(false);
  };

  return (
    <section
      id="celebration"
      aria-labelledby="celebration-heading"
      className="scroll-mt-14 relative z-10 py-20 sm:py-28 px-5"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Big Editorial 20 */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            dir="ltr"
            className="font-editorial text-[6.5rem] sm:text-[8.5rem] font-semibold leading-none tracking-tight bg-gradient-to-b from-[#b85472] via-[#c76c87] to-[#b9916a] bg-clip-text text-transparent select-none mb-2"
          >
            {CELEBRATION_CONTENT.ageNumber}
          </div>

          <p
            dir="ltr"
            className="font-editorial italic text-2xl sm:text-3xl text-[#963c58] mb-3"
          >
            {CELEBRATION_CONTENT.englishHeadline}
          </p>

          <h2
            id="celebration-heading"
            className="text-2xl sm:text-3xl font-semibold text-[#2f1c24] mb-10 text-balance"
          >
            {CELEBRATION_CONTENT.arabicHeadline}
          </h2>
        </motion.div>

        {/* Interactive Cake Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#fffbfd] border border-[#b85472]/15 px-5 py-9 sm:px-10 sm:py-12 shadow-[0_18px_45px_-26px_rgba(150,60,88,0.28)]"
        >
          {/* Interactive SVG Cake & Numeral Candles */}
          <div className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={handleBlowCandles}
              aria-label={
                candlesBlown
                  ? 'الشموع مطفأة بعد أمنية عيد الميلاد'
                  : 'اضغطي لإطفاء شموع الرقم عشرين على الكعكة'
              }
              className="group relative flex flex-col items-center justify-center p-3 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472]/50 transition-transform active:scale-[0.98]"
            >
              {/* Soft warm halo behind lit flames */}
              {!candlesBlown && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 w-44 h-24 rounded-full blur-2xl opacity-55 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 211, 138, 0.7) 0%, rgba(245, 180, 198, 0.25) 55%, transparent 80%)',
                  }}
                />
              )}

              <svg
                viewBox="0 0 280 230"
                className="w-60 sm:w-72 h-auto overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFBFD" />
                    <stop offset="100%" stopColor="#F9E8EE" />
                  </linearGradient>
                  <linearGradient id="cakeBase" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F7DFE7" />
                    <stop offset="100%" stopColor="#ECC2D0" />
                  </linearGradient>
                  <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F2DFD6" />
                    <stop offset="50%" stopColor="#FFF9F6" />
                    <stop offset="100%" stopColor="#EAD2C8" />
                  </linearGradient>
                  <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF7CC" />
                    <stop offset="55%" stopColor="#F9B858" />
                    <stop offset="100%" stopColor="#E47A5E" />
                  </linearGradient>
                </defs>

                {/* Pedestal & Pearl Plate */}
                <path
                  d="M114 196 H166 L174 214 H106 Z"
                  fill="#EAD5DC"
                />
                <ellipse cx="140" cy="216" rx="52" ry="6" fill="#E3C7D0" />
                <ellipse cx="140" cy="195" rx="108" ry="12" fill="url(#plateGrad)" />
                <ellipse
                  cx="140"
                  cy="195"
                  rx="108"
                  ry="12"
                  stroke="#C9A47C"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  fill="none"
                />

                {/* Bottom Cake Tier */}
                <rect
                  x="56"
                  y="134"
                  width="168"
                  height="58"
                  rx="16"
                  fill="url(#cakeBase)"
                  stroke="#D9A3B4"
                  strokeWidth="1"
                />
                {/* Satin Champagne Ribbon on Bottom Tier */}
                <rect
                  x="56"
                  y="163"
                  width="168"
                  height="10"
                  fill="#C9A47C"
                  fillOpacity="0.55"
                />
                {/* Delicate Ribbon Bow Center */}
                <path
                  d="M140 168 C130 160 122 161 123 168 C124 174 132 173 140 168 Z"
                  fill="#B9916A"
                />
                <path
                  d="M140 168 C150 160 158 161 157 168 C156 174 148 173 140 168 Z"
                  fill="#B9916A"
                />
                <circle cx="140" cy="168" r="3" fill="#9E744E" />

                {/* Top Cake Tier */}
                <rect
                  x="82"
                  y="88"
                  width="116"
                  height="48"
                  rx="14"
                  fill="url(#cakeTop)"
                  stroke="#E3BAC7"
                  strokeWidth="1"
                />

                {/* Pearl Frosting Swags */}
                <path
                  d="M84 96 Q99 109 114 96 Q128 109 140 96 Q152 109 166 96 Q181 109 196 96"
                  fill="none"
                  stroke="#E8BCCB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="99" cy="134" r="3" fill="#FFFBFD" />
                <circle cx="119" cy="134" r="3" fill="#FFFBFD" />
                <circle cx="140" cy="134" r="3" fill="#FFFBFD" />
                <circle cx="161" cy="134" r="3" fill="#FFFBFD" />
                <circle cx="181" cy="134" r="3" fill="#FFFBFD" />

                {/* Candle "2" */}
                <g transform="translate(115, 42)">
                  {/* Wick */}
                  <line
                    x1="6"
                    y1="0"
                    x2="6"
                    y2="8"
                    stroke="#5C3B47"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Candle Body */}
                  <path
                    d="M-4 14 C-4 7 15 7 15 15 C15 22 4 27 -4 36 H16"
                    fill="none"
                    stroke="#B85472"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M-4 14 C-4 7 15 7 15 15 C15 22 4 27 -4 36 H16"
                    fill="none"
                    stroke="#EBC4D0"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Candle "0" */}
                <g transform="translate(158, 42)">
                  {/* Wick */}
                  <line
                    x1="4"
                    y1="0"
                    x2="4"
                    y2="8"
                    stroke="#5C3B47"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Candle Body */}
                  <ellipse
                    cx="4"
                    cy="22"
                    rx="10"
                    ry="14"
                    fill="none"
                    stroke="#B85472"
                    strokeWidth="6.5"
                  />
                  <ellipse
                    cx="4"
                    cy="22"
                    rx="10"
                    ry="14"
                    fill="none"
                    stroke="#EBC4D0"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Lit Flames OR Smoke Wisps */}
                {!candlesBlown ? (
                  <g>
                    {/* Flame over 2 */}
                    <g transform="translate(121, 22)" className="animate-flame">
                      <ellipse
                        cx="0"
                        cy="10"
                        rx="7"
                        ry="12"
                        fill="rgba(249, 184, 88, 0.28)"
                      />
                      <path
                        d="M0 0 C5 7 5.5 14 0 18 C-5.5 14 -5 7 0 0 Z"
                        fill="url(#flameGrad)"
                      />
                    </g>
                    {/* Flame over 0 */}
                    <g transform="translate(162, 22)" className="animate-flame">
                      <ellipse
                        cx="0"
                        cy="10"
                        rx="7"
                        ry="12"
                        fill="rgba(249, 184, 88, 0.28)"
                      />
                      <path
                        d="M0 0 C5 7 5.5 14 0 18 C-5.5 14 -5 7 0 0 Z"
                        fill="url(#flameGrad)"
                      />
                    </g>
                  </g>
                ) : (
                  <g key={smokeKey}>
                    {/* Rising Smoke Wisps */}
                    <path
                      d="M121 40 Q116 28 123 18 Q128 10 120 2"
                      fill="none"
                      stroke="#A98A95"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="animate-smoke"
                    />
                    <path
                      d="M162 40 Q167 28 160 18 Q155 10 163 2"
                      fill="none"
                      stroke="#A98A95"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="animate-smoke"
                    />
                  </g>
                )}
              </svg>
            </button>

            {/* Controls & Wish Reveal */}
            {!candlesBlown ? (
              <div className="mt-4 flex flex-col items-center gap-4">
                <p className="text-sm text-[#6b4b58]">
                  {CELEBRATION_CONTENT.promptBeforeBlow}
                </p>
                <button
                  type="button"
                  onClick={handleBlowCandles}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 rounded-full bg-[#b85472] hover:bg-[#963c58] active:scale-[0.98] text-white text-sm font-medium transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472] focus-visible:ring-offset-2"
                >
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>{CELEBRATION_CONTENT.blowButtonLabel}</span>
                </button>
              </div>
            ) : (
              <AnimatePresence>
                <motion.div
                  key="after-blow"
                  data-testid="candle-wish-message"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 max-w-md mx-auto space-y-3"
                >
                  <div className="space-y-2 text-base sm:text-lg leading-relaxed text-[#2f1c24] font-medium">
                    {CELEBRATION_CONTENT.postBlowLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleRelight}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 text-xs font-medium text-[#7e5b69] hover:text-[#963c58] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472]/40 rounded-full"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>إشعال الشموع مرة ثانية</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
