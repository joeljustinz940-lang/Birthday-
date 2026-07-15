import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart, Gift, Share2, Volume2, VolumeX } from "lucide-react";
import { audio } from "../utils/audio";
import { confetti } from "../utils/confetti";

export default function FinalCelebration() {
  const [isCelebrated, setIsCelebrated] = useState(false);
  const [extraHearts, setExtraHearts] = useState<Array<{ id: number; x: number; size: number; speed: number; delay: number }>>([]);
  const [extraBalloons, setExtraBalloons] = useState<Array<{ id: number; x: number; size: number; color: string; speed: number }>>([]);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(audio.getMutedState());
  }, []);

  const handleMuteToggle = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  const triggerGrandFinale = () => {
    setIsCelebrated(true);

    // 1. Play grand sound sequence
    audio.playFirework();
    setTimeout(() => audio.playFirework(), 400);
    setTimeout(() => audio.playSparkle(), 800);
    setTimeout(() => audio.playFirework(), 1400);
    setTimeout(() => audio.playPop(), 1800);

    // 2. Explode giant confetti blasts
    confetti.burst(window.innerWidth * 0.25, window.innerHeight * 0.3, 50);
    confetti.burst(window.innerWidth * 0.75, window.innerHeight * 0.4, 50);
    confetti.burst(window.innerWidth * 0.5, window.innerHeight * 0.5, 75);

    // 3. Continuous rain
    confetti.startRain();

    // 4. Spawn beautiful extra floating hearts & balloons
    const heartsArray = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      size: Math.random() * 20 + 20,
      speed: Math.random() * 2 + 1.5,
      delay: Math.random() * 3,
    }));
    setExtraHearts(heartsArray);

    const balloonColors = [
      "from-pink-500 to-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.4)]",
      "from-purple-600 to-fuchsia-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]",
      "from-indigo-500 to-purple-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]",
    ];
    const balloonsArray = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      size: Math.random() * 25 + 40,
      color: balloonColors[i % balloonColors.length],
      speed: Math.random() * 1.5 + 1.0,
    }));
    setExtraBalloons(balloonsArray);

    // Turn off rain after 10 seconds to save CPU
    setTimeout(() => {
      confetti.stopRain();
    }, 12000);
  };

  const closeCelebration = () => {
    setIsCelebrated(false);
    confetti.stopRain();
    setExtraHearts([]);
    setExtraBalloons([]);
  };

  return (
    <div
      id="final-celebration-section"
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto px-4 py-16 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12 mb-16"
    >
      {/* Background glow and sparks */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,79,163,0.06)_0,transparent_70%)] pointer-events-none" />

      {/* Main Trigger Hub */}
      <div className="text-center z-10 px-4 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-neon-pink to-royal-purple p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(255,79,163,0.4)] mb-6 animate-pulse">
          <div className="w-full h-full rounded-full bg-matte-black flex items-center justify-center border border-neon-pink/30">
            <Gift className="w-8 h-8 text-neon-pink animate-bounce" />
          </div>
        </div>

        <h3 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-200 to-fuchsia-300 mb-3 tracking-tight">
          Ready For The Final Celebration?
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-lg mx-auto mb-8 leading-relaxed">
          You've caught butterflies, blown candles, and unlocked beautiful secrets. Now, unlock the grand, magical final birthday blessing!
        </p>

        {/* Grand trigger button */}
        <button
          id="grand-finale-trigger-btn"
          onClick={triggerGrandFinale}
          className="relative px-8 py-4 bg-gradient-to-r from-neon-pink via-purple-600 to-royal-purple rounded-2xl text-white font-extrabold text-lg md:text-xl tracking-wide shadow-[0_0_30px_rgba(255,79,163,0.5)] border border-white/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer animate-bounce"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 animate-spin-slow" />
            One Last Surprise!
            <Sparkles className="w-6 h-6 animate-spin-slow" />
          </span>
        </button>
      </div>

      {/* Ambient Sound Trigger */}
      <button
        id="finale-mute-btn"
        onClick={handleMuteToggle}
        className="absolute bottom-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition cursor-pointer flex items-center justify-center z-10"
        title="Toggle Audio Synth"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-gray-400" /> : <Volume2 className="w-5 h-5 text-neon-pink" />}
      </button>

      {/* Floating Celebration Overlay */}
      <AnimatePresence>
        {isCelebrated && (
          <motion.div
            id="grand-finale-overlay"
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex flex-col items-center justify-center text-center p-4 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Overlay background extra decoration (hearts rising) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {extraHearts.map((h) => (
                <motion.div
                  key={h.id}
                  className="absolute text-pink-500/30"
                  style={{
                    left: `${h.x}%`,
                    bottom: `-40px`,
                  }}
                  animate={{
                    y: -window.innerHeight - 100,
                    x: [0, (Math.random() - 0.5) * 60, 0],
                  }}
                  transition={{
                    duration: h.speed * 4,
                    delay: h.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Heart style={{ width: `${h.size}px`, height: `${h.size}px` }} className="fill-current" />
                </motion.div>
              ))}

              {/* Extra Balloons rising */}
              {extraBalloons.map((b) => (
                <motion.div
                  key={b.id}
                  className={`absolute rounded-full bg-gradient-to-tr opacity-25 ${b.color}`}
                  style={{
                    width: `${b.size}px`,
                    height: `${b.size * 1.2}px`,
                    left: `${b.x}%`,
                    bottom: `-120px`,
                  }}
                  animate={{
                    y: -window.innerHeight - 200,
                  }}
                  transition={{
                    duration: b.speed * 4.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="absolute top-2 left-2 w-2 h-4 bg-white/30 rounded-full" />
                </motion.div>
              ))}
            </div>

            {/* Glowing grand card */}
            <motion.div
              id="grand-finale-card"
              className="relative max-w-2xl w-full px-6 py-10 md:px-10 md:py-14 rounded-3xl bg-matte-black/80 border border-neon-pink/30 shadow-[0_0_50px_rgba(255,79,163,0.35)] z-20 flex flex-col items-center"
              initial={{ scale: 0.3, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.3, y: 100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              <div className="absolute top-[-30px] p-4 rounded-full bg-neon-pink text-white shadow-[0_0_20px_#FF4FA3] animate-bounce">
                <Sparkles className="w-8 h-8" />
              </div>

              {/* Heart logo */}
              <Heart className="w-16 h-16 text-neon-pink fill-neon-pink animate-pulse mb-6 drop-shadow-[0_0_15px_rgba(255,79,163,0.6)]" />

              <h2 className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-200 to-fuchsia-100 mb-6 font-sans tracking-tight leading-tight">
                "May your dreams come true, your smile never fade..."
              </h2>

              <p className="text-lg md:text-xl text-gray-200 font-medium leading-relaxed mb-8 max-w-lg">
                "...and your life be filled with love, laughter, success, and happiness. Happy Birthday! ❤️"
              </p>

              {/* Subtitle letter */}
              <p className="text-3xl md:text-4xl font-extrabold text-neon-pink drop-shadow-[0_0_12px_#FF4FA3] font-handwriting mb-8 tracking-wide">
                Wishing You the Best Always!
              </p>

              {/* Action row */}
              <div className="flex flex-wrap gap-4 items-center justify-center">
                <button
                  id="finale-again-btn"
                  onClick={() => {
                    audio.playFirework();
                    confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 80);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-neon-pink/15 hover:bg-neon-pink/25 border border-neon-pink/30 text-neon-pink font-semibold text-xs md:text-sm transition duration-300 cursor-pointer active:scale-95"
                >
                  More Sparkles!
                </button>
                <button
                  id="finale-close-btn"
                  onClick={closeCelebration}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-semibold text-xs md:text-sm transition duration-300 cursor-pointer active:scale-95"
                >
                  Close & Explore
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
