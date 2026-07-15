import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, Sparkles, Heart, Smile, PartyPopper } from "lucide-react";

import BackgroundDecorations from "./components/BackgroundDecorations";
import CustomCursor from "./components/CustomCursor";
import LandingScreen from "./components/LandingScreen";
import ButterflyCatch from "./components/ButterflyCatch";
import FloatingHearts from "./components/FloatingHearts";
import SurpriseGift from "./components/SurpriseGift";
import BlowCandles from "./components/BlowCandles";
import SecretLetter from "./components/SecretLetter";
import WishesCarousel from "./components/WishesCarousel";
import FinalCelebration from "./components/FinalCelebration";

import { audio } from "./utils/audio";

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const roomsRef = useRef<HTMLDivElement | null>(null);

  // Sync mute state with our Audio Synth Engine
  useEffect(() => {
    setIsMuted(audio.getMutedState());
  }, []);

  const handleMuteToggle = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  const handleOpenSurprise = () => {
    setIsUnlocked(true);
    // Smooth scroll down to interactive rooms
    setTimeout(() => {
      roomsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Helper to scroll to specific section IDs
  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-white font-sans bg-matte-black selection:bg-neon-pink selection:text-white overflow-x-hidden">
      {/* Global Background Graphics Canvas */}
      <BackgroundDecorations />

      {/* Decorative Floating Particles from Design HTML */}
      <div className="absolute top-20 left-10 text-neon-pink opacity-40 text-2xl animate-pulse pointer-events-none select-none z-0">🦋</div>
      <div className="absolute top-60 right-20 text-royal-purple opacity-40 text-3xl animate-bounce pointer-events-none select-none z-0">🦋</div>
      <div className="absolute bottom-40 left-1/4 text-neon-pink opacity-30 text-xl animate-pulse pointer-events-none select-none z-0">❤️</div>
      <div className="absolute top-1/3 right-1/4 text-royal-purple opacity-30 text-2xl animate-bounce pointer-events-none select-none z-0">❤️</div>
      <div className="absolute bottom-10 right-10 text-neon-pink opacity-20 text-4xl animate-pulse pointer-events-none select-none z-0">✨</div>

      {/* Global Interactive Custom Cursor Trail */}
      <CustomCursor />

      {/* Floating Header Toolbar */}
      <header className="fixed top-4 left-4 right-4 md:left-12 md:right-12 h-16 rounded-full flex items-center justify-between px-6 md:px-8 z-40 bg-white/5 border border-white/10 backdrop-blur-md shadow-lg shadow-[#FF4FA3]/5">
        {/* Brand Emblem */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-neon-pink to-royal-purple p-0.5 flex items-center justify-center shadow-[0_0_12px_rgba(255,79,163,0.3)]">
            <div className="w-full h-full rounded-full bg-matte-black flex items-center justify-center">
              <Heart className="w-4 h-4 text-neon-pink fill-neon-pink animate-pulse" />
            </div>
          </div>
          <span className="font-extrabold text-sm md:text-base tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-fuchsia-200">
            For You ✨
          </span>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-4">
          {isUnlocked && (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-gray-400">
              {/* Simple Equalizer visualization bars */}
              <div className="flex gap-0.5 items-end h-3 w-4">
                <div className={`w-[2px] bg-neon-pink rounded-full ${isMuted ? "h-1" : "h-3 animate-[pulse_0.6s_infinite]"}`} />
                <div className={`w-[2px] bg-fuchsia-400 rounded-full ${isMuted ? "h-1" : "h-2.5 animate-[pulse_0.4s_infinite_0.15s]"}`} />
                <div className={`w-[2px] bg-royal-purple rounded-full ${isMuted ? "h-1" : "h-3.5 animate-[pulse_0.8s_infinite_0.3s]"}`} />
              </div>
              <span>Theme Melody Active</span>
            </div>
          )}

          {/* Synth Audio Toggle Button */}
          <button
            id="global-header-mute-btn"
            onClick={handleMuteToggle}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition hover:scale-105 active:scale-95 cursor-pointer shadow-[0_0_10px_rgba(255,255,255,0.05)]"
            title="Toggle Background Music"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-gray-400" /> : <Volume2 className="w-5 h-5 text-neon-pink animate-pulse" />}
          </button>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="relative w-full">
        {/* Landing screen takes full initial height */}
        <LandingScreen onOpen={handleOpenSurprise} />

        {/* Interactive Surprises Rooms Grid / Scroll Area */}
        <div
          ref={roomsRef}
          className="relative w-full max-w-7xl mx-auto px-4 md:px-8 pb-20 space-y-24 scroll-mt-20"
        >
          {isUnlocked ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-20"
            >
              {/* Category Anchor Quick links / Local Navigation Tabs */}
              <div className="sticky top-24 z-30 py-3.5 flex justify-center w-full">
                <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-[20px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5">
                  <button
                    onClick={() => setActiveTab("all")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      activeTab === "all" ? "bg-gradient-to-r from-neon-pink to-royal-purple text-white shadow-md" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    All Rooms
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("games");
                      scrollToId("butterfly-catch-game-section");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      activeTab === "games" ? "bg-neon-pink/15 border border-neon-pink/30 text-neon-pink shadow-xs" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    🦋 Fun & Games
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("candles");
                      scrollToId("blow-candles-section");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      activeTab === "candles" ? "bg-neon-pink/15 border border-neon-pink/30 text-neon-pink shadow-xs" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    🎂 Blowing Candles
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("letter");
                      scrollToId("surprise-gift-box-section");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      activeTab === "letter" ? "bg-neon-pink/15 border border-neon-pink/30 text-neon-pink shadow-xs" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    🎁 Heart & Letters
                  </button>
                </div>
              </div>

              {/* Dynamic room filters based on active category */}
              {(activeTab === "all" || activeTab === "games") && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="space-y-16"
                >
                  <div className="text-center">
                    <span className="px-3.5 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-xs uppercase font-bold tracking-widest shadow-[0_0_10px_rgba(255,79,163,0.1)]">
                      The Fun Arcade
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
                      Let's Play Birthday Games!
                    </h2>
                  </div>

                  <ButterflyCatch />
                  <FloatingHearts />
                </motion.div>
              )}

              {(activeTab === "all" || activeTab === "candles") && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="space-y-16"
                >
                  <div className="text-center">
                    <span className="px-3.5 py-1 rounded-full bg-royal-purple/10 border border-royal-purple/20 text-fuchsia-300 text-xs uppercase font-bold tracking-widest">
                      Simulate Candle Blow
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
                      Blow the Candles & Seal a Wish
                    </h2>
                  </div>

                  <BlowCandles />
                </motion.div>
              )}

              {(activeTab === "all" || activeTab === "letter") && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="space-y-16"
                >
                  <div className="text-center">
                    <span className="px-3.5 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-xs uppercase font-bold tracking-widest shadow-[0_0_10px_rgba(255,79,163,0.1)]">
                      Heartfelt Treasures
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
                      Open Gifts & Sealed Envelopes
                    </h2>
                  </div>

                  <SurpriseGift onMusicStarted={(isMuted) => setIsMuted(isMuted)} />
                  <SecretLetter />
                </motion.div>
              )}

              {(activeTab === "all" || activeTab === "letter") && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="space-y-16"
                >
                  <div className="text-center">
                    <span className="px-3.5 py-1 rounded-full bg-royal-purple/10 border border-royal-purple/20 text-fuchsia-300 text-xs uppercase font-bold tracking-widest">
                      Words of Wisdom
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
                      Birthday Wishes & Blessings
                    </h2>
                  </div>

                  <WishesCarousel />
                </motion.div>
              )}

              {/* Final Celebration room (always shown when unlocked at the very bottom) */}
              {activeTab === "all" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="space-y-16"
                >
                  <div className="text-center">
                    <span className="px-3.5 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-xs uppercase font-bold tracking-widest shadow-[0_0_10px_rgba(255,79,163,0.1)]">
                      Grand Finale
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
                      The Ultimate Birthday Blessing
                    </h2>
                  </div>

                  <FinalCelebration />
                </motion.div>
              )}
            </motion.div>
          ) : (
            /* locked state prompt before landing is clicked */
            <div className="w-full text-center py-24 px-4 bg-white/5 border border-white/10 rounded-[32px] backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 flex flex-col items-center justify-center">
              <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4 animate-pulse">
                Surprise Box Locked 🔒
              </span>
              <p className="text-sm md:text-base text-gray-400 max-w-sm">
                Scroll to the top and click the <strong>"Open Your Surprise"</strong> button to unlock all games, custom music, and birthday letter rooms!
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-6 px-5 py-2.5 rounded-xl border border-neon-pink/20 bg-neon-pink/10 text-neon-pink text-xs font-bold uppercase tracking-wider hover:bg-neon-pink/20 cursor-pointer"
              >
                Go to Top
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-white/10 bg-black/40 backdrop-blur-xl relative z-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xl md:text-2xl font-extrabold text-neon-pink drop-shadow-[0_0_10px_rgba(255,79,163,0.4)] font-handwriting mb-3 tracking-wide">
            Made with ❤️ Especially for You
          </p>
        </div>
      </footer>
    </div>
  );
}
