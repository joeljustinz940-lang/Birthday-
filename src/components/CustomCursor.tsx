import { useEffect, useState, useRef } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
  vx: number;
  vy: number;
}

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const sparkleIdRef = useRef(0);

  useEffect(() => {
    // Check if device is touch-enabled
    const checkDevice = () => {
      const touchCapable =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        (navigator as any).msMaxTouchPoints > 0;
      setIsMobile(touchCapable);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (isMobile) return;

    // Track mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Spawn sparkle with some probability or movement delta
      if (Math.random() < 0.45) {
        const id = sparkleIdRef.current++;
        const colors = ["#FF4FA3", "#7B2CBF", "#FFB6C1", "#E0B0FF"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 6 + 2;
        
        const newSparkle: Sparkle = {
          id,
          x: e.clientX,
          y: e.clientY,
          size,
          color,
          alpha: 1.0,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 + 0.5, // slightly drifting down
        };

        setSparkles((prev) => [...prev.slice(-40), newSparkle]); // Limit array length
      }
    };

    // Track cursor hovering on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("[role='button']") ||
        target.classList.contains("interactive")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    // Animation loop for sparkles
    let animationId: number;
    const updateSparkles = () => {
      setSparkles((prev) =>
        prev
          .map((s) => ({
            ...s,
            x: s.x + s.vx,
            y: s.y + s.vy,
            alpha: s.alpha - 0.025,
          }))
          .filter((s) => s.alpha > 0)
      );
      animationId = requestAnimationFrame(updateSparkles);
    };
    updateSparkles();

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        id="custom-cursor-ring"
        className="fixed w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border border-neon-pink/50 pointer-events-none z-50 transition-transform duration-100 ease-out shadow-[0_0_10px_rgba(255,79,163,0.3)]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `scale(${isHovered ? 1.5 : 1.0})`,
          backgroundColor: isHovered ? "rgba(255, 79, 163, 0.1)" : "transparent",
        }}
      />
      {/* Inner Dot */}
      <div
        id="custom-cursor-dot"
        className="fixed w-2 h-2 -ml-1 -mt-1 rounded-full bg-neon-pink pointer-events-none z-50 shadow-[0_0_8px_#FF4FA3]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />

      {/* Sparkles */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="fixed pointer-events-none z-50 rounded-full"
          style={{
            left: `${s.x}px`,
            top: `${s.y}px`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            opacity: s.alpha,
            boxShadow: `0 0 ${s.size * 1.5}px ${s.color}`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </>
  );
}
