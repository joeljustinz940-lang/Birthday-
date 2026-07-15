import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { BirthdayWish } from "../types";

const WISHES_DATA: BirthdayWish[] = [
  {
    id: "w-1",
    author: "William Shakespeare",
    text: "With mirth and laughter let old wrinkles come. May your life be filled with nothing but beauty, smiles, and deep love.",
  },
  {
    id: "w-2",
    author: "Inspirational Blessing",
    text: "May you fly like a butterfly, shine like a star, and may your dreams reach beyond the highest mountains. Have a beautiful birthday!",
  },
  {
    id: "w-3",
    author: "Ancient Proverb",
    text: "Grow old along with me! The best is yet to be, the last of life, for which the first was made. Happy Birthday, my dear friend!",
  },
  {
    id: "w-4",
    author: "Heartfelt Promise",
    text: "No matter how far we drift, our laughter and memories will always keep us bound. You deserve endless magic and success today!",
  },
  {
    id: "w-5",
    author: "Ralph Waldo Emerson",
    text: "Write it on your heart that every day is the best day in the year. Wishing you a year ahead full of wonder and radiant smiles.",
  },
];

export default function WishesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // Auto advance every 5 seconds

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? WISHES_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === WISHES_DATA.length - 1 ? 0 : prev + 1));
  };

  // Variants for fade & slide
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <div
      id="wishes-carousel-section"
      className="relative flex flex-col items-center justify-center min-h-[400px] w-full max-w-4xl mx-auto px-4 py-12 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#FF4FA3]/5 overflow-hidden mt-12"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-royal-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl pointer-events-none" />

      {/* Quote decoration */}
      <div className="absolute top-6 left-6 opacity-5 pointer-events-none">
        <Quote className="w-24 h-24 text-white" />
      </div>

      <div className="text-center z-10 mb-8 px-4">
        <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-royal-purple mb-2">
          <Sparkles className="w-6 h-6 text-neon-pink animate-pulse" />
          Words of Wisdom & Wishes
          <Sparkles className="w-6 h-6 text-royal-purple animate-pulse" />
        </h3>
        <p className="text-sm md:text-base text-gray-300 max-w-md mx-auto">
          Take a moment to read beautiful selected birthday quotes and blessings.
        </p>
      </div>

      {/* Main Slider Panel */}
      <div className="relative w-full flex items-center justify-between px-4 md:px-10 h-[180px] z-10">
        {/* Left Arrow */}
        <button
          id="carousel-prev-btn"
          onClick={handlePrev}
          className="p-2 md:p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Carousel Content */}
        <div className="flex-1 max-w-2xl px-6 relative overflow-hidden h-full flex flex-col items-center justify-center text-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.25 },
              }}
              className="absolute inset-0 flex flex-col justify-center items-center px-4"
            >
              <p className="text-white text-base md:text-lg lg:text-xl font-medium leading-relaxed italic max-w-xl">
                "{WISHES_DATA[currentIndex].text}"
              </p>
              <h5 className="text-neon-pink font-bold text-xs md:text-sm tracking-widest uppercase mt-4">
                — {WISHES_DATA[currentIndex].author}
              </h5>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrow */}
        <button
          id="carousel-next-btn"
          onClick={handleNext}
          className="p-2 md:p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Navigation Indicators */}
      <div className="flex gap-2.5 mt-6 z-10">
        {WISHES_DATA.map((_, i) => (
          <button
            key={i}
            id={`carousel-indicator-${i}`}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setCurrentIndex(i);
            }}
            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
              i === currentIndex ? "bg-neon-pink w-6 shadow-[0_0_8px_#FF4FA3]" : "bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
