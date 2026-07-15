import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Heart, ChevronDown } from "lucide-react";
import { audio } from "../utils/audio";

interface LandingScreenProps {
  onOpen: () => void;
}

export default function LandingScreen({ onOpen }: LandingScreenProps) {
  const textToType = "Today is all about celebrating your beautiful smile, your kindness, and the happiness you bring into everyone's life.";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + textToType.charAt(index));
      index++;
      if (index >= textToType.length) {
        clearInterval(interval);
      }
    }, 45); // comfortable typewriter speed

    return () => clearInterval(interval);
  }, []);

  const handleOpenSurprise = () => {
    audio.playSparkle();
    onOpen();
  };

  return (
    <div
      id="landing-screen"
      className="relative flex flex-col items-center justify-center min-h-screen w-full px-4 text-center overflow-hidden z-10"
    >
      {/* Decorative large flowing abstract gradient light behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-gradient-to-tr from-neon-pink/20 to-royal-purple/20 blur-3xl pointer-events-none" />

      <div className="max-w-3xl flex flex-col items-center">
        {/* Sparkle emblem */}
        <motion.div
          className="flex gap-2 items-center px-4 py-2 rounded-full bg-neon-pink/10 border border-neon-pink/25 text-neon-pink text-xs font-semibold uppercase tracking-widest mb-6 shadow-[0_0_12px_rgba(255,79,163,0.15)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles className="w-4 h-4 text-neon-pink animate-spin-slow" />
          Happy Birthday To A Special Soul
          <Sparkles className="w-4 h-4 text-neon-pink animate-spin-slow" />
        </motion.div>

        {/* Happy Birthday Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-fuchsia-300 tracking-tight leading-tight mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          🎉 Happy Birthday, Abi! ✨
        </motion.h1>

        {/* Typewriter message */}
        <div className="min-h-[72px] md:min-h-[60px] max-w-xl mb-12">
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed font-sans font-medium">
            {typedText}
            {typedText.length < textToType.length && (
              <span className="inline-block w-1.5 h-4 bg-neon-pink ml-1 animate-pulse" />
            )}
          </p>
        </div>

        {/* Glowing trigger button */}
        <motion.button
          id="open-surprise-btn"
          onClick={handleOpenSurprise}
          className="relative px-8 py-4 bg-gradient-to-r from-neon-pink to-royal-purple rounded-2xl text-white font-extrabold text-base md:text-lg tracking-wide border border-white/20 shadow-[0_0_25px_rgba(255,79,163,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Heart className="w-5 h-5 text-white fill-current group-hover:scale-110 transition-transform" />
          Open Your Surprise
          <Heart className="w-5 h-5 text-white fill-current group-hover:scale-110 transition-transform" />
        </motion.button>

        {/* Small hint text */}
        <motion.p
          className="text-[10px] uppercase tracking-widest text-gray-500 font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          Turns on music & unlocks interactive rooms
        </motion.p>
      </div>

      {/* Bounce scroll down arrow */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-1.5 pointer-events-none opacity-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ repeat: Infinity, duration: 2.0 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Scroll Down</span>
        <ChevronDown className="w-5 h-5 text-white animate-bounce" />
      </motion.div>
    </div>
  );
}
