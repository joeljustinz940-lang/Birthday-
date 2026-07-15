import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, Volume2, Sparkles } from "lucide-react";
import { audio } from "../utils/audio";
import { confetti } from "../utils/confetti";

interface SurpriseGiftProps {
  onMusicStarted: (isMuted: boolean) => void;
}

export default function SurpriseGift({ onMusicStarted }: SurpriseGiftProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = (e: React.MouseEvent) => {
    if (isOpen) return;

    setIsOpen(true);

    // 1. Synthesize background birthday instrumental music
    audio.startBirthdayMusic();
    onMusicStarted(false); // Notify App state that music started and is active

    // 2. Play firework sound
    audio.playFirework();

    // 3. Trigger immediate giant confetti blast
    confetti.burst(e.clientX, e.clientY, 70);

    // 4. Trigger continuous beautiful confetti rain for a few seconds
    confetti.startRain();
    setTimeout(() => {
      confetti.stopRain();
    }, 5500);
  };

  return (
    <div
      id="surprise-gift-box-section"
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto px-4 py-12 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Visual Ambient Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-neon-pink/15 to-royal-purple/15 blur-3xl pointer-events-none" />

      {/* Title */}
      <div className="text-center z-10 mb-8 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-purple-400 to-royal-purple mb-2">
          <Sparkles className="w-6 h-6 text-neon-pink animate-pulse" />
          The Secret Surprise Gift
          <Sparkles className="w-6 h-6 text-royal-purple animate-pulse" />
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-md mx-auto">
          Hover over and tap the magical glowing box to open your special birthday surprise and play the music!
        </p>
      </div>

      {/* Gift Arena */}
      <div className="relative w-full flex items-center justify-center h-[280px] z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="gift-box"
              className="relative cursor-pointer group"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Outer Pulsing Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-neon-pink to-royal-purple opacity-40 blur-xl group-hover:opacity-75 transition-opacity duration-500 animate-pulse" />

              {/* Gift Container */}
              <div className="relative w-40 h-40 bg-gradient-to-br from-matte-black via-fuchsia-950 to-purple-950 rounded-2xl border-2 border-neon-pink/60 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(255,79,163,0.3)]">
                {/* Vertical Ribbon */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-neon-pink shadow-[0_0_10px_rgba(255,79,163,0.6)]" />
                {/* Horizontal Ribbon */}
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-6 bg-neon-pink shadow-[0_0_10px_rgba(255,79,163,0.6)]" />

                {/* Bow */}
                <div className="absolute top-[-22px] left-1/2 -translate-x-1/2 flex gap-1 pointer-events-none">
                  <div className="w-10 h-10 rounded-full border-4 border-neon-pink bg-purple-950 rotate-45 transform origin-bottom-right" />
                  <div className="w-10 h-10 rounded-full border-4 border-neon-pink bg-purple-950 -rotate-45 transform origin-bottom-left" />
                </div>

                {/* Gift Icon Overlay */}
                <Gift className="w-14 h-14 text-white z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] animate-bounce" />

                {/* Tap to open tag */}
                <span className="absolute bottom-2.5 text-[10px] md:text-xs text-neon-pink font-bold uppercase tracking-widest animate-pulse z-10">
                  Tap to Open
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              className="flex flex-col items-center justify-center max-w-lg px-6 py-8 rounded-2xl bg-gradient-to-r from-neon-pink/15 to-royal-purple/15 border border-neon-pink/30 shadow-[0_0_30px_rgba(255,79,163,0.25)] text-center relative overflow-hidden"
              initial={{ scale: 0.3, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              {/* Spinning background rays */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,79,163,0.15)_0,transparent_60%)] animate-pulse" />

              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-neon-pink/20 border border-neon-pink/30 text-neon-pink mb-4 shadow-[0_0_15px_rgba(255,79,163,0.3)] animate-bounce">
                <Volume2 className="w-8 h-8" />
              </div>

              <h4 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 mb-2 font-sans tracking-tight">
                You deserve endless happiness.
              </h4>
              <p className="text-3xl md:text-4xl font-extrabold text-neon-pink drop-shadow-[0_0_12px_rgba(255,79,163,0.5)] font-handwriting mt-1">
                Happy Birthday! ❤️
              </p>

              <p className="text-xs md:text-sm text-gray-400 mt-4 max-w-sm">
                🎵 Background instrumental has started looping. Feel free to explore the other rooms!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
