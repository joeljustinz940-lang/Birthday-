import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MailOpen, Lock, Check } from "lucide-react";
import { audio } from "../utils/audio";

export default function SecretLetter() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    audio.playSparkle();
  };

  return (
    <div
      id="secret-letter-section"
      className="relative flex flex-col items-center justify-center min-h-[550px] w-full max-w-4xl mx-auto px-4 py-12 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Decorative Lights */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-royal-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center z-10 mb-8 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-royal-purple mb-2">
          {isOpen ? <MailOpen className="w-6 h-6 text-neon-pink animate-bounce" /> : <Mail className="w-6 h-6 text-neon-pink animate-pulse" />}
          The Secret Heartfelt Letter
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-md mx-auto">
          Tuck away from the noise and open this sealed letter written especially for you on your beautiful day!
        </p>
      </div>

      {/* Envelope Arena */}
      <div className="relative w-full flex items-center justify-center min-h-[350px] z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              className="relative cursor-pointer group flex flex-col items-center"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Outer Envelope Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-pink to-royal-purple opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-300" />

              {/* Envelope Case */}
              <div className="relative w-80 h-48 bg-gradient-to-br from-[#1C1C1E] to-[#121214] border border-white/10 rounded-2xl shadow-2xl flex flex-col items-center justify-center">
                {/* Visual Envelope fold borders */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,79,163,0.1)_0,transparent_75%)]" />

                {/* Wax seal simulation */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-r from-neon-pink to-royal-purple p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(255,79,163,0.4)] animate-pulse group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-full bg-matte-black flex items-center justify-center border border-neon-pink/35">
                    <Lock className="w-5 h-5 text-neon-pink" />
                  </div>
                </div>

                {/* Cute stamp */}
                <div className="absolute top-4 right-4 w-10 h-12 border border-dashed border-white/20 rounded-xs flex items-center justify-center">
                  <span className="text-[10px] text-gray-500">Love</span>
                </div>

                <span className="absolute bottom-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest group-hover:text-neon-pink transition duration-300">
                  Tap to Break Wax Seal
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter-card"
              className="w-full max-w-2xl px-6 py-8 md:px-8 md:py-10 rounded-2xl bg-[#FFFDF9] text-[#1E1E1F] border border-[#EBEBEB] shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col overflow-y-auto max-h-[480px]"
              initial={{ scale: 0.85, opacity: 0, y: 60 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              {/* Seal Opened Stamp */}
              <div className="flex justify-end mb-4">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-600 font-semibold text-[10px] uppercase tracking-wider">
                  <Check className="w-3.5 h-3.5" />
                  Opened Secures
                </span>
              </div>

              {/* Heartfelt Letter Contents */}
              <div className="flex-1 font-sans">
                <p className="text-lg md:text-xl font-extrabold text-neon-pink font-sans border-b border-gray-100 pb-2 mb-4">
                  Dear Abi, ✨
                </p>

                <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
                  <p>
                    Happy Birthday! On this extraordinarily beautiful day, I wanted to pause, step away from all the digital noise, and write down some real, heartfelt thoughts about what your presence truly means to me and everyone around you.
                  </p>
                  <p>
                    From the late-night laughter to the quiet times where we support each other through life's storms, having you in my life has been one of the greatest blessings I could ever ask for. You possess a rare, sparkling magic—a warmth and kindness that lights up every room and brings calm to every heart.
                  </p>
                  <p>
                    Today is not just a celebration of your age, but a beautiful reminder to celebrate your beautiful smile, your incredible resilience, and the sheer happiness you effortlessly radiate.
                  </p>
                  <p>
                    May this new chapter of your journey bring you boundless opportunities, deep love, sparkling adventures, and the inner peace you deserve. Continue being the wonderful, radiant soul you are.
                  </p>
                </div>

                <div className="border-t border-gray-100 mt-6 pt-4 flex flex-col items-end">
                  <p className="text-xs text-gray-400">With endless love and appreciation,</p>
                  <p className="font-handwriting text-rose-500 font-extrabold text-3xl md:text-4xl mt-1 tracking-wide">
                    Your Best Friend ❤️
                  </p>
                </div>
              </div>

              {/* Reset button */}
              <button
                id="close-letter-btn"
                onClick={() => setIsOpen(false)}
                className="mt-6 self-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200 font-bold text-xs rounded-xl transition duration-300 cursor-pointer"
              >
                Seal Envelope Back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
