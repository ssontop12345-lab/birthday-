import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { CountdownGate } from './components/CountdownGate';
import { FinaleSection } from './components/FinaleSection';
import { GiftBoxesSection } from './components/GiftBoxesSection';
import { LetterSection } from './components/LetterSection';
import { LittleWorldSection } from './components/LittleWorldSection';
import { SongSection } from './components/SongSection';
import { WelcomeSection } from './components/WelcomeSection';
import { WishesSection } from './components/WishesSection';
import { triggerFinaleShimmer } from './utils/celebration';
import { getRemainingTime } from './utils/countdown';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const countdown = getRemainingTime(nowMs);
  const wasLockedRef = useRef<boolean>(!countdown.isUnlocked);

  useEffect(() => {
    if (countdown.isUnlocked) {
      return;
    }

    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [countdown.isUnlocked]);

  useEffect(() => {
    if (countdown.isUnlocked && wasLockedRef.current) {
      wasLockedRef.current = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
      triggerFinaleShimmer();
    }
  }, [countdown.isUnlocked]);

  const handleStartJourney = () => {
    const target = document.getElementById('celebration');
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleReplayFromTop = () => {
    const welcome = document.getElementById('welcome');
    if (welcome) {
      welcome.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div
      dir="rtl"
      data-experience-state={countdown.isUnlocked ? 'unlocked' : 'locked'}
      className="relative min-h-[100svh] bg-gradient-to-b from-[#fdf6f8] via-[#faf0f4] to-[#fdf6f8] text-[#2f1c24]"
    >
      <AmbientBackdrop />

      <AnimatePresence mode="wait">
        {!countdown.isUnlocked ? (
          <CountdownGate key="countdown-gate" countdown={countdown} />
        ) : (
          <motion.div
            key="birthday-experience"
            data-testid="birthday-experience"
            initial={shouldReduceMotion ? false : { opacity: 0.92 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <main>
              <WelcomeSection onStart={handleStartJourney} />
              <BirthdayCakeSection />
              <LittleWorldSection />
              <SongSection />
              <GiftBoxesSection />
              <WishesSection />
              <LetterSection />
            </main>
            <FinaleSection onReplayFromTop={handleReplayFromTop} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
