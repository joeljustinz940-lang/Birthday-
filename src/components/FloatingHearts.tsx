import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Sparkles, Smile } from "lucide-react";
import { InteractiveHeart } from "../types";
import { audio } from "../utils/audio";
import { confetti } from "../utils/confetti";

const HEARTS_CONTENT = {
  compliment: [
    "Your laugh is literally the highlight of my day! 😂",
    "You have an amazing sense of style and carry yourself with such grace! 👗",
    "You're one of the most intellectually inspiring people I know. 🧠",
    "You possess an aura of warmth that puts everyone at absolute ease! 🌸",
    "You are a rare gem—so genuine, loyal, and incredibly talented! 💎",
  ],
  message: [
    "I am so unbelievably grateful for our friendship and all the memories we share. 🫂",
    "On your birthday, I hope you feel surrounded by all the love you so selflessly give out! ❤️",
    "You are a true pillar of support and a brilliant guiding light in my life. 🕯️",
    "Distance or time never changes how much you mean to me! 🗺️",
    "May your day be just as beautiful, brilliant, and radiant as you are! 🌟",
  ],
  memory: [
    "Remember that time we couldn't stop laughing at that ridiculous joke for hours? 🤣",
    "Our late-night walks and deep talks under the stars are memories I cherish forever. 🌌",
    "That chaotic road trip where we got lost but found the absolute best diner ever! 🍟",
    "When we tried baking and ended up covering the entire kitchen in a cloud of flour! 🥞",
    "Sharing headphone splitters and singing along to our favorite songs off-key! 🎧",
  ],
};

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<InteractiveHeart[]>([]);
  const [selectedItem, setSelectedItem] = useState<{
    text: string;
    type: "compliment" | "message" | "memory";
  } | null>(null);

  // Spawn a heart with specific type
  const spawnHeart = (type: "compliment" | "message" | "memory") => {
    const id = `heart-${Date.now()}-${Math.random()}`;
    const pool = HEARTS_CONTENT[type];
    const content = pool[Math.floor(Math.random() * pool.length)];
    const size = Math.random() * 20 + 35; // 35px to 55px
    const x = Math.random() * 80 + 10; // 10% to 90%

    const newHeart: InteractiveHeart = {
      id,
      x,
      y: 0,
      size,
      speed: Math.random() * 0.7 + 0.4,
      content,
      type,
      clicked: false,
    };

    // Sparkle sound on spawn
    audio.playSparkle();

    setHearts((prev) => [...prev, newHeart]);
  };

  // Run continuous vertical floating physics
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) =>
        prev
          .map((h) => ({
            ...h,
            y: h.y + h.speed,
          }))
          .filter((h) => h.y < 110 && !h.clicked)
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handleHeartClick = (e: React.MouseEvent, h: InteractiveHeart) => {
    e.stopPropagation();
    
    // Play sound and burst confetti
    audio.playSparkle();
    confetti.burst(e.clientX, e.clientY, 20);

    // Mark as clicked
    setHearts((prev) => prev.filter((item) => item.id !== h.id));
    setSelectedItem({
      text: h.content,
      type: h.type,
    });
  };

  // Color mapper based on heart type
  const getColorClasses = (type: "compliment" | "message" | "memory") => {
    switch (type) {
      case "compliment":
        return "text-pink-500 hover:text-pink-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.6)]";
      case "message":
        return "text-purple-500 hover:text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]";
      case "memory":
        return "text-amber-400 hover:text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]";
    }
  };

  const getLabel = (type: "compliment" | "message" | "memory") => {
    switch (type) {
      case "compliment":
        return "Compliment";
      case "message":
        return "Secret Message";
      case "memory":
        return "Funny Memory";
    }
  };

  return (
    <div
      id="floating-hearts-interaction-section"
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto px-4 py-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-royal-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center z-10 mb-6 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-fuchsia-400 mb-2">
          <Heart className="w-6 h-6 text-neon-pink fill-neon-pink animate-pulse" />
          Interactive Hearts
          <Heart className="w-6 h-6 text-fuchsia-400 fill-fuchsia-400 animate-pulse" />
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-md mx-auto">
          Tap the buttons below to spawn different themed hearts. Then, click the floating hearts to unlock secrets!
        </p>

        {/* Control Spawn Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
          <button
            id="spawn-compliment-btn"
            onClick={() => spawnHeart("compliment")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-400 font-medium text-xs md:text-sm transition-all duration-300 shadow-[0_0_12px_rgba(244,63,94,0.1)] active:scale-95 cursor-pointer"
          >
            <Smile className="w-4 h-4" />
            + Compliment Heart (Pink)
          </button>
          <button
            id="spawn-message-btn"
            onClick={() => spawnHeart("message")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 font-medium text-xs md:text-sm transition-all duration-300 shadow-[0_0_12px_rgba(168,85,247,0.1)] active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            + Message Heart (Purple)
          </button>
          <button
            id="spawn-memory-btn"
            onClick={() => spawnHeart("memory")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 font-medium text-xs md:text-sm transition-all duration-300 shadow-[0_0_12px_rgba(245,158,11,0.1)] active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            + Memory Heart (Gold)
          </button>
        </div>
      </div>

      {/* Hearts Floating Container */}
      <div className="relative w-full h-[280px] bg-black/30 border border-white/5 rounded-2xl overflow-hidden">
        {hearts.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-center p-4">
            <p className="text-gray-500 animate-pulse text-xs md:text-sm">Click any button above to launch floating hearts!</p>
          </div>
        )}

        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              className={`absolute cursor-pointer p-1 select-none ${getColorClasses(h.type)}`}
              style={{
                left: `${h.x}%`,
                bottom: `${h.y}%`,
                transform: "translate(-50%, 50%)",
              }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.15 } }}
              whileHover={{ scale: 1.2 }}
              onClick={(e) => handleHeartClick(e, h)}
            >
              <Heart
                style={{ width: `${h.size}px`, height: `${h.size}px` }}
                className="fill-current stroke-current"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Selected Secret Message View */}
      <div className="w-full mt-6 h-28 md:h-24 flex items-center justify-center px-4 relative z-10">
        <AnimatePresence mode="wait">
          {selectedItem ? (
            <motion.div
              key={selectedItem.text}
              className="flex flex-col items-center justify-center p-4 md:p-5 rounded-2xl bg-gradient-to-r from-matte-black/60 to-matte-black/40 border border-white/10 shadow-xl max-w-2xl text-center"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <span
                className={`text-[10px] md:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 bg-white/5 ${
                  selectedItem.type === "compliment"
                    ? "text-pink-400 border border-pink-500/20"
                    : selectedItem.type === "message"
                    ? "text-purple-400 border border-purple-500/20"
                    : "text-amber-400 border border-amber-500/20"
                }`}
              >
                {getLabel(selectedItem.type)}
              </span>
              <p className="text-white font-medium text-sm md:text-base">{selectedItem.text}</p>
            </motion.div>
          ) : (
            <motion.p
              key="placeholder"
              className="text-xs md:text-sm text-gray-500 italic text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
            >
              The secrets of the hearts will be displayed here once popped...
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
