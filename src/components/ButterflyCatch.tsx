import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Star, Trophy, Wind } from "lucide-react";
import { CatchableButterfly } from "../types";
import { audio } from "../utils/audio";

const BUTTERFLY_QUOTES = [
  "\"The secret of life is to enjoy the passage of time.\" — Wishing you a timeless birthday! 🦋",
  "\"A friend is someone who knows all about you and still loves you.\" — Thank you for being that friend! ❤️",
  "\"May you live all the days of your life, especially today!\" 🌟",
  "\"Count your age by friends, not years. Count your life by smiles, not tears.\" 🎂",
  "\"With mirth and laughter let old wrinkles come.\" — Have the happiest birthday! 🎉",
  "\"The more you praise and celebrate your life, the more there is in life to celebrate.\" 🍾",
  "\"Kindness is like a butterfly, it lands on those who need it most.\" You are kindness itself! 🦋",
  "\"A beautiful soul deserves a beautiful day.\" Happy Birthday! ✨",
];

// High quality design presets with beautiful primary & secondary accent colors
const BUTTERFLY_THEMES = [
  { color: "#FF4FA3", accentColor: "#FFC2E0", name: "Pink Blossom" },
  { color: "#7B2CBF", accentColor: "#E0AAFF", name: "Imperial Violet" },
  { color: "#FF7300", accentColor: "#FFD60A", name: "Sunset Aurelia" },
  { color: "#00E5FF", accentColor: "#B9F6CA", name: "Cyan Swallowtail" },
  { color: "#00FF87", accentColor: "#FFF9C4", name: "Emerald Urania" },
];

interface DetailedButterfly extends CatchableButterfly {
  accentColor: string;
  flapSpeed: number; // Duration of flap cycle in seconds
  phaseOffset: number; // Random start point for sinusoidal drift
}

interface SparkleTrail {
  id: string;
  x: number;
  y: number;
  color: string;
  size: number;
}

export default function ButterflyCatch() {
  const [butterflies, setButterflies] = useState<DetailedButterfly[]>([]);
  const [score, setScore] = useState(0);
  const [selectedQuote, setSelectedQuote] = useState<string | null>(null);
  const [sparkleTrails, setSparkleTrails] = useState<SparkleTrail[]>([]);
  const playAreaRef = useRef<HTMLDivElement | null>(null);

  // Initialize beautiful butterflies
  useEffect(() => {
    const initialButterflies: DetailedButterfly[] = Array.from({ length: 6 }, (_, i) => {
      const id = `butterfly-${i}`;
      const theme = BUTTERFLY_THEMES[i % BUTTERFLY_THEMES.length];
      const quote = BUTTERFLY_QUOTES[i % BUTTERFLY_QUOTES.length];
      
      return {
        id,
        x: Math.random() * 70 + 15,
        y: Math.random() * 70 + 15,
        scale: Math.random() * 0.25 + 0.85,
        vx: (Math.random() - 0.5) * 1.6,
        vy: (Math.random() - 0.5) * 1.6,
        color: theme.color,
        accentColor: theme.accentColor,
        quote,
        caught: false,
        flapSpeed: 0.16 + Math.random() * 0.1,
        phaseOffset: Math.random() * Math.PI * 2,
      };
    });

    setButterflies(initialButterflies);
  }, []);

  // Physics, flutter, and sparkle trail update loop
  useEffect(() => {
    let tick = 0;
    const interval = setInterval(() => {
      tick++;

      // Update positions
      setButterflies((prev) =>
        prev.map((bf) => {
          if (bf.caught) return bf;

          // Natural butterfly movement is chaotic but graceful.
          // We combine velocity, sinusoidal wiggle, and drift currents.
          const waveX = Math.sin(tick * 0.08 + bf.phaseOffset) * 0.25;
          const waveY = Math.cos(tick * 0.05 + bf.phaseOffset) * 0.35;

          // Velocity updates slightly with random wind
          let nvx = bf.vx + (Math.random() - 0.5) * 0.18 + waveX * 0.1;
          let nvy = bf.vy + (Math.random() - 0.5) * 0.18 + waveY * 0.1;

          // Keep within graceful speed limit
          const maxSpeed = 1.8;
          const currentSpeed = Math.sqrt(nvx * nvx + nvy * nvy);
          if (currentSpeed > maxSpeed) {
            nvx = (nvx / currentSpeed) * maxSpeed;
            nvy = (nvy / currentSpeed) * maxSpeed;
          }

          let nx = bf.x + nvx;
          let ny = bf.y + nvy;

          // Smooth elastic soft bounces off borders (10% to 90%)
          if (nx < 8 || nx > 92) {
            nvx = -nvx * 0.95;
            nx = Math.max(8, Math.min(92, nx));
          }
          if (ny < 8 || ny > 92) {
            nvy = -nvy * 0.95;
            ny = Math.max(8, Math.min(92, ny));
          }

          return {
            ...bf,
            x: nx,
            y: ny,
            vx: nvx,
            vy: nvy,
          };
        })
      );

      // Spawn sparkle trails occasionally
      if (tick % 3 === 0) {
        setButterflies((currentBfs) => {
          const newSparkles = currentBfs.map((bf) => ({
            id: `sparkle-${bf.id}-${Date.now()}-${Math.random()}`,
            x: bf.x,
            y: bf.y,
            color: bf.color,
            size: Math.random() * 4 + 3,
          }));

          setSparkleTrails((prev) => {
            // Keep maximum sparkles in list to preserve rendering performance
            const updated = [...prev, ...newSparkles];
            if (updated.length > 35) {
              return updated.slice(updated.length - 35);
            }
            return updated;
          });

          return currentBfs;
        });
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Sparkle decay interval (removes older sparkles cleanly)
  useEffect(() => {
    const decayInterval = setInterval(() => {
      setSparkleTrails((prev) => prev.slice(3));
    }, 1200);
    return () => clearInterval(decayInterval);
  }, []);

  const handleCatch = (e: React.MouseEvent, bf: DetailedButterfly) => {
    e.stopPropagation();
    if (bf.caught) return;

    // Trigger sweet sparkle bell chime synthesizer
    audio.playSparkle();

    // Spawn high-density explosion sparkles on spot
    const explosionSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: `burst-${bf.id}-${i}-${Date.now()}`,
      // Distribute randomly around the butterfly spot
      x: bf.x + (Math.random() - 0.5) * 8,
      y: bf.y + (Math.random() - 0.5) * 8,
      color: "#FFFFFF",
      size: Math.random() * 6 + 6,
    }));

    setSparkleTrails((prev) => [...prev, ...explosionSparkles]);

    // Respawn with a magical fade and new position
    setButterflies((prev) =>
      prev.map((item) => {
        if (item.id === bf.id) {
          const randomQuote = BUTTERFLY_QUOTES[Math.floor(Math.random() * BUTTERFLY_QUOTES.length)];
          const randomTheme = BUTTERFLY_THEMES[Math.floor(Math.random() * BUTTERFLY_THEMES.length)];
          return {
            ...item,
            x: Math.random() * 70 + 15,
            y: Math.random() * 70 + 15,
            vx: (Math.random() - 0.5) * 1.8,
            vy: (Math.random() - 0.5) * 1.8,
            color: randomTheme.color,
            accentColor: randomTheme.accentColor,
            quote: randomQuote,
          };
        }
        return item;
      })
    );

    setScore((prev) => prev + 1);
    setSelectedQuote(bf.quote);
  };

  return (
    <div
      id="butterfly-catch-game-section"
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto px-4 py-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Soft gradient spotlights */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-royal-purple/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-neon-pink/15 rounded-full blur-3xl pointer-events-none" />

      {/* Title Details */}
      <div className="text-center z-10 mb-6 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-400 to-neon-pink mb-2">
          <Sparkles className="w-5 h-5 text-fuchsia-400 animate-pulse" />
          Magical Butterfly Oasis
          <Sparkles className="w-5 h-5 text-neon-pink animate-pulse" />
        </h3>
        <p className="text-xs md:text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
          Watch the gorgeous 3D butterflies flutter with lifelike physics and golden sparkle trails. Catch them with a gentle tap to reveal beautiful birthday sentiments!
        </p>
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 font-bold text-xs md:text-sm tracking-wide shadow-lg">
            <Trophy className="w-4 h-4 text-yellow-400 animate-pulse" />
            Butterflies Unlocked: {score}
          </span>
          <span className="hidden md:flex items-center gap-1 text-[10px] uppercase font-bold text-gray-400 tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <Wind className="w-3.5 h-3.5 text-sky-400 animate-pulse" /> Physics active
          </span>
        </div>
      </div>

      {/* Simulated Garden Window Box */}
      <div
        ref={playAreaRef}
        className="relative w-full h-[340px] md:h-[400px] bg-gradient-to-b from-black/50 to-purple-950/20 border border-white/10 rounded-2xl overflow-hidden"
        style={{ perspective: "1000px" }}
      >
        {/* Sparkle Trail Renderer */}
        <AnimatePresence>
          {sparkleTrails.map((sp) => (
            <motion.div
              key={sp.id}
              className="absolute rounded-full pointer-events-none blur-[1px]"
              style={{
                left: `${sp.x}%`,
                top: `${sp.y}%`,
                width: sp.size,
                height: sp.size,
                backgroundColor: sp.color,
                boxShadow: `0 0 8px ${sp.color}, 0 0 15px ${sp.color}`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0.9, scale: 1 }}
              animate={{ opacity: 0, scale: 0.1, y: -10 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>

        {/* Realistic Interactive 3D Flapping Butterflies */}
        {butterflies.map((bf) => {
          // Calculate heading angle based on velocity vectors for a natural flying focus
          const headingAngle = Math.atan2(bf.vy, bf.vx) * (180 / Math.PI) + 90;

          return (
            <motion.div
              key={bf.id}
              className="absolute select-none cursor-pointer p-4 z-10"
              style={{
                left: `${bf.x}%`,
                top: `${bf.y}%`,
                transform: "translate(-50%, -50%)",
                transformStyle: "preserve-3d",
              }}
              animate={{
                rotate: headingAngle,
                scale: bf.scale,
              }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 18,
              }}
              onClick={(e) => handleCatch(e, bf)}
              whileHover={{ scale: bf.scale * 1.15 }}
            >
              {/* 3D Butterfly Container */}
              <div
                className="relative w-12 h-16 flex items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Left Wings (Forewing & Hindwing combined) */}
                <motion.div
                  className="absolute right-[50%] top-0 h-full w-8 origin-right"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{
                    rotateY: [0, -75, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: bf.flapSpeed,
                    ease: "easeInOut",
                  }}
                >
                  <svg
                    width="40"
                    height="64"
                    viewBox="0 0 50 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute right-0 top-0 overflow-visible"
                    style={{ filter: `drop-shadow(0 0 12px ${bf.color})` }}
                  >
                    <defs>
                      <linearGradient id={`left-grad-${bf.id}`} x1="100%" y1="50%" x2="0%" y2="50%">
                        <stop offset="0%" stopColor={bf.color} />
                        <stop offset="60%" stopColor={bf.accentColor} />
                        <stop offset="100%" stopColor="#0a050a" />
                      </linearGradient>
                    </defs>
                    {/* Upper & Lower Wing Shape */}
                    <path
                      d="M 50 40 C 40 18, 14 3, 4 14 C -4 23, 10 38, 45 42 C 30 50, 8 64, 16 75 C 22 81, 35 70, 50 40 Z"
                      fill={`url(#left-grad-${bf.id})`}
                      stroke="rgba(255, 255, 255, 0.4)"
                      strokeWidth="1"
                    />
                    {/* Realistic Intricate Wing Veins */}
                    <path
                      d="M 50 40 Q 32 23, 11 16 M 50 40 Q 25 31, 7 28 M 50 40 Q 28 41, 16 44 M 50 40 Q 33 53, 20 67 M 50 40 Q 42 61, 34 71"
                      stroke="rgba(255, 255, 255, 0.35)"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                    />
                    {/* Glowing Margin Dots */}
                    <circle cx="5" cy="16" r="1.5" fill="#FFFFFF" />
                    <circle cx="9" cy="26" r="1" fill="#FFFFFF" />
                    <circle cx="15" cy="34" r="1.2" fill="#FFFFFF" />
                    <circle cx="19" cy="65" r="1" fill="#FFFFFF" />
                    <circle cx="25" cy="72" r="1" fill="#FFFFFF" />
                  </svg>
                </motion.div>

                {/* Right Wings (Forewing & Hindwing combined) */}
                <motion.div
                  className="absolute left-[50%] top-0 h-full w-8 origin-left"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{
                    rotateY: [0, 75, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: bf.flapSpeed,
                    ease: "easeInOut",
                  }}
                >
                  <svg
                    width="40"
                    height="64"
                    viewBox="0 0 50 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute left-0 top-0 overflow-visible"
                    style={{ filter: `drop-shadow(0 0 12px ${bf.color})` }}
                  >
                    <defs>
                      <linearGradient id={`right-grad-${bf.id}`} x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor={bf.color} />
                        <stop offset="60%" stopColor={bf.accentColor} />
                        <stop offset="100%" stopColor="#0a050a" />
                      </linearGradient>
                    </defs>
                    {/* Upper & Lower Wing Shape */}
                    <path
                      d="M 0 40 C 10 18, 36 3, 46 14 C 54 23, 40 38, 5 42 C 20 50, 42 64, 34 75 C 28 81, 15 70, 0 40 Z"
                      fill={`url(#right-grad-${bf.id})`}
                      stroke="rgba(255, 255, 255, 0.4)"
                      strokeWidth="1"
                    />
                    {/* Realistic Intricate Wing Veins */}
                    <path
                      d="M 0 40 Q 18 23, 39 16 M 0 40 Q 25 31, 43 28 M 0 40 Q 22 41, 34 44 M 0 40 Q 17 53, 30 67 M 0 40 Q 8 61, 16 71"
                      stroke="rgba(255, 255, 255, 0.35)"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                    />
                    {/* Glowing Margin Dots */}
                    <circle cx="45" cy="16" r="1.5" fill="#FFFFFF" />
                    <circle cx="41" cy="26" r="1" fill="#FFFFFF" />
                    <circle cx="35" cy="34" r="1.2" fill="#FFFFFF" />
                    <circle cx="31" cy="65" r="1" fill="#FFFFFF" />
                    <circle cx="25" cy="72" r="1" fill="#FFFFFF" />
                  </svg>
                </motion.div>

                {/* Dark Textured Butterfly Body & Delicate Curly Antennae */}
                <div className="absolute w-[3px] h-[36px] bg-gradient-to-b from-stone-900 to-black rounded-full shadow-lg z-10">
                  {/* Left Antenna */}
                  <div className="absolute -top-[10px] -left-[6px] w-[8px] h-[12px] border-l-[1px] border-t-[1px] border-stone-300 rounded-tl-full opacity-80" />
                  {/* Right Antenna */}
                  <div className="absolute -top-[10px] right-[1px] w-[8px] h-[12px] border-r-[1px] border-t-[1px] border-stone-300 rounded-tr-full opacity-80" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quotes Display Board */}
      <div className="w-full mt-6 h-24 md:h-20 flex items-center justify-center px-4 relative z-10">
        <AnimatePresence mode="wait">
          {selectedQuote ? (
            <motion.div
              key={selectedQuote}
              className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl shadow-[#FF4FA3]/5 text-center text-white italic text-xs md:text-sm max-w-2xl font-medium"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {selectedQuote}
            </motion.div>
          ) : (
            <motion.p
              key="placeholder"
              className="text-xs text-gray-400 italic text-center opacity-80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              🦋 Gently tap on any of the gorgeous 3D butterflies to reveal a birthday blessing!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
