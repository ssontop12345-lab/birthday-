import { motion, useReducedMotion } from 'motion/react';

const SHIMMER_STARS = [
  { id: 's1', top: '10%', left: '14%', size: 10, delay: 0 },
  { id: 's2', top: '22%', left: '84%', size: 8, delay: 1.1 },
  { id: 's3', top: '42%', left: '9%', size: 7, delay: 0.6 },
  { id: 's4', top: '58%', left: '89%', size: 11, delay: 1.7 },
  { id: 's5', top: '76%', left: '18%', size: 8, delay: 0.9 },
  { id: 's6', top: '88%', left: '78%', size: 9, delay: 1.4 },
];

export function AmbientBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft pearlescent blush light fields */}
      <div
        className="absolute -top-32 right-[-12%] h-[420px] w-[420px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 198, 214, 0.55) 0%, rgba(253, 246, 248, 0) 70%)',
        }}
      />
      <div
        className="absolute top-[38%] left-[-14%] h-[460px] w-[460px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(235, 206, 220, 0.55) 0%, rgba(253, 246, 248, 0) 72%)',
        }}
      />
      <div
        className="absolute -bottom-36 right-[18%] h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(227, 198, 175, 0.32) 0%, rgba(253, 246, 248, 0) 70%)',
        }}
      />

      {/* Delicate 4-point champagne & pearl stars */}
      {SHIMMER_STARS.map((star) => (
        <motion.svg
          key={star.id}
          viewBox="0 0 24 24"
          width={star.size}
          height={star.size}
          style={{ top: star.top, left: star.left }}
          className="absolute text-[#c89f78]/45"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.25, 0.75, 0.25],
                  scale: [0.92, 1.08, 0.92],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 4.5,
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
    </div>
  );
}
