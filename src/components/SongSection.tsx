import { ExternalLink, Music2, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SONG_CONFIG } from '../config/song';
import { SONG_CONTENT } from '../data/content';

export function SongSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="song"
      aria-labelledby="song-heading"
      className="scroll-mt-14 relative z-10 py-20 sm:py-28 px-5"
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
            {SONG_CONTENT.kicker}
          </p>
          <h2
            id="song-heading"
            dir="ltr"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2f1c24] mb-6"
          >
            {SONG_CONTENT.englishTitle}
          </h2>

          <div className="space-y-2.5 text-base sm:text-[17px] leading-[1.85] text-[#4f3440] max-w-md mx-auto">
            {SONG_CONTENT.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </motion.div>

        {/* Luxury Pink Music Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#fffbfd] border border-[#b85472]/16 p-5 sm:p-7 shadow-[0_18px_45px_-28px_rgba(150,60,88,0.28)]"
        >
          {/* Track Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#b85472]/12">
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f6dce5] to-[#e7bfd0] border border-[#b85472]/20 flex items-center justify-center text-[#963c58] shrink-0"
              >
                <Music2 className="w-5 h-5" />
              </div>
              <div dir="ltr" className="text-left">
                <h3 className="font-editorial text-2xl font-semibold text-[#2f1c24] leading-tight">
                  {SONG_CONFIG.trackName}
                </h3>
                <p className="text-xs sm:text-sm text-[#6b4b58]">
                  {SONG_CONFIG.artistName} · {SONG_CONFIG.albumName}
                </p>
              </div>
            </div>

            <span className="text-xs text-[#8e6c79]">اختيار جمان</span>
          </div>

          {/* Official Spotify Embed (User-initiated play only, zero autoplay) */}
          <div className="rounded-2xl overflow-hidden bg-[#faf0f4]">
            <iframe
              title={`${SONG_CONFIG.trackName} — ${SONG_CONFIG.artistName} on Spotify`}
              src={SONG_CONFIG.spotifyEmbedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full"
            />
          </div>

          {/* Direct Open & Search Fallback Links */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <a
              href={SONG_CONFIG.spotifyTrackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#b85472] hover:bg-[#963c58] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472] focus-visible:ring-offset-2"
            >
              <span>افتحيها على Spotify</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={SONG_CONFIG.spotifySearchFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#b85472]/25 hover:border-[#b85472]/50 text-[#6b4b58] hover:text-[#2f1c24] text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b85472]/40"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>بحث Spotify احتياطي</span>
            </a>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#8e6c79]">
            {SONG_CONTENT.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
