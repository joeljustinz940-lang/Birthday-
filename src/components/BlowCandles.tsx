import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Sparkles } from "lucide-react";
import { audio } from "../utils/audio";
import { confetti } from "../utils/confetti";

export default function BlowCandles() {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [isWished, setIsWished] = useState(false);
  const [isBlackout, setIsBlackout] = useState(false);

  // Blow out candles handler
  const handleBlowOut = () => {
    if (candlesLit.every((c) => !c)) return;

    // Extinguish all candles
    setCandlesLit([false, false, false, false, false]);

    // Play blow wind sound
    audio.playBlow();

    // 1. Show blackout overlay for 1.5 seconds
    setIsBlackout(true);

    setTimeout(() => {
      // 2. Clear blackout
      setIsBlackout(false);
      setIsWished(true);

      // 3. Trigger massive celebration!
      // Multiple fireworks sound bursts
      audio.playFirework();
      setTimeout(() => audio.playFirework(), 500);
      setTimeout(() => audio.playFirework(), 1200);

      // Multi-colored confetti blast and continuous rain
      confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 80);
      confetti.startRain();
      setTimeout(() => {
        confetti.stopRain();
      }, 6000);
    }, 1500);
  };

  const handleCandleClick = (index: number) => {
    if (!candlesLit[index]) return;

    // Extinguish specific candle
    const updated = [...candlesLit];
    updated[index] = false;
    setCandlesLit(updated);

    audio.playBlow();

    // If all blown out, trigger global wish
    if (updated.every((c) => !c)) {
      handleBlowOut();
    }
  };

  const handleReset = () => {
    setCandlesLit([true, true, true, true, true]);
    setIsWished(false);
  };

  return (
    <div
      id="blow-candles-section"
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto px-4 py-12 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Glow backgrounds */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-royal-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center z-10 mb-6 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-fuchsia-400 mb-2">
          <Flame className="w-6 h-6 text-neon-pink animate-pulse" />
          Blow the Candles!
          <Flame className="w-6 h-6 text-fuchsia-400 animate-pulse" />
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-md mx-auto">
          Make a wish! Click the candle flames directly to blow them out and celebrate!
        </p>
      </div>

      {/* Cake and Candles Arena */}
      <div className="relative w-full flex flex-col items-center justify-center h-[280px] z-10 select-none">
        <AnimatePresence mode="wait">
          {!isWished ? (
            <motion.div
              key="cake-and-candles"
              className="relative flex flex-col items-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              {/* Candles */}
              <div className="flex gap-4 mb-[-8px] relative z-20">
                {candlesLit.map((isLit, i) => (
                  <div key={i} className="flex flex-col items-center cursor-pointer relative" onClick={() => handleCandleClick(i)}>
                    {isLit && (
                      <motion.div
                        className="absolute top-[-26px] flex flex-col items-center"
                        animate={{
                          scale: [1, 1.15, 0.95, 1],
                          y: [0, -2, 1, 0],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6 + Math.random() * 0.4,
                          ease: "easeInOut",
                        }}
                      >
                        {/* Candle Flame Glow */}
                        <div className="absolute w-6 h-6 bg-amber-500/30 rounded-full blur-md" />
                        {/* Candle Flame */}
                        <div className="w-4 h-6 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-200 rounded-full shadow-[0_0_8px_#F59E0B]" />
                      </motion.div>
                    )}
                    {/* Candle Body */}
                    <div className="w-2.5 h-12 bg-gradient-to-b from-fuchsia-400 to-purple-600 rounded-t-sm shadow-md border-b border-purple-700" />
                    {/* Candle Wick */}
                    <div className="absolute top-[-3px] left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-black" />
                  </div>
                ))}
              </div>

              {/* Multi-tier Cake */}
              <div className="relative flex flex-col items-center">
                {/* Frosting / Topping tier 1 */}
                <div className="w-44 h-10 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 rounded-t-xl border border-pink-400/30 relative z-10 flex justify-around px-2 items-center">
                  <div className="w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_4px_#fde047]" />
                  <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_4px_#c084fc]" />
                  <div className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_4px_#67e8f9]" />
                </div>
                {/* Cake body tier 1 */}
                <div className="w-56 h-12 bg-gradient-to-r from-fuchsia-900 to-purple-900 rounded-t-xl border border-purple-700/40 mt-[-4px] flex justify-around px-4 items-center shadow-md">
                  <span className="text-white/20 font-extrabold text-[10px] uppercase tracking-widest">Strawberry</span>
                </div>
                {/* Cake body tier 2 */}
                <div className="w-72 h-14 bg-gradient-to-r from-purple-950 via-matte-black to-purple-950 rounded-t-2xl border border-white/5 mt-[-4px] flex justify-around px-6 items-center shadow-lg relative">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-pink-500/20 rounded-t-2xl blur-xs" />
                  <span className="text-pink-400/30 font-extrabold text-xs uppercase tracking-[0.2em] font-sans">Chocolate Delight</span>
                </div>
                {/* Stand / Plate */}
                <div className="w-80 h-3 bg-gradient-to-r from-white/10 via-white/30 to-white/10 rounded-full mt-[-2px] border border-white/10 shadow-[0_5px_15px_rgba(0,0,0,0.5)]" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="wished-state"
              className="flex flex-col items-center justify-center max-w-lg px-6 py-6 rounded-2xl bg-gradient-to-r from-neon-pink/15 to-royal-purple/15 border border-neon-pink/30 shadow-[0_0_25px_rgba(255,79,163,0.25)] text-center relative"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              <div className="w-12 h-12 rounded-full bg-neon-pink/20 border border-neon-pink/30 text-neon-pink flex items-center justify-center mb-3 animate-bounce shadow-[0_0_12px_#FF4FA3]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 mb-1">
                Your wish is sealed in the stars!
              </h4>
              <p className="text-2xl md:text-3xl font-extrabold text-neon-pink drop-shadow-[0_0_10px_rgba(255,79,163,0.4)] font-handwriting">
                May your dreams come true! 💫
              </p>

              <button
                id="re-light-candles-btn"
                onClick={handleReset}
                className="mt-5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 rounded-xl transition duration-300 cursor-pointer"
              >
                Re-light Candles
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Secret blackout overlay for candles wish */}
      <AnimatePresence>
        {isBlackout && (
          <motion.div
            id="candle-blackout-overlay"
            className="fixed inset-0 bg-black/95 z-[9999] flex flex-col items-center justify-center text-center px-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.h4
              className="text-white text-2xl md:text-3xl font-semibold tracking-wide italic font-handwriting drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Make your secret wish now... 🤫🎂
            </motion.h4>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
