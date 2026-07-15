import { useEffect, useRef } from "react";

export default function BackgroundDecorations() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track window resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle Classes
    class Star {
      x: number = Math.random() * width;
      y: number = Math.random() * height;
      size: number = Math.random() * 1.5 + 0.5;
      alpha: number = Math.random();
      speed: number = Math.random() * 0.01 + 0.005;

      update() {
        this.alpha += this.speed;
        if (this.alpha > 1 || this.alpha < 0) {
          this.speed = -this.speed;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = Math.max(0, Math.min(1, this.alpha));
        c.fillStyle = "#FFFFFF";
        c.shadowBlur = 4;
        c.shadowColor = "#FF4FA3";
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    class FloatingHeart {
      x: number = Math.random() * width;
      y: number = height + Math.random() * 100 + 20;
      size: number = Math.random() * 12 + 6;
      speed: number = Math.random() * 0.8 + 0.3;
      angle: number = Math.random() * Math.PI * 2;
      wiggleSpeed: number = Math.random() * 0.02 + 0.01;
      opacity: number = Math.random() * 0.5 + 0.2;
      color: string = Math.random() > 0.5 ? "rgba(255, 79, 163, " : "rgba(123, 44, 191, ";

      update() {
        this.y -= this.speed;
        this.angle += this.wiggleSpeed;
        this.x += Math.sin(this.angle) * 0.3;

        // Reset to bottom if off-screen
        if (this.y < -30) {
          this.y = height + 40;
          this.x = Math.random() * width;
          this.opacity = Math.random() * 0.5 + 0.2;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = this.opacity;
        c.fillStyle = this.color + "1)";
        c.shadowBlur = 8;
        c.shadowColor = this.color === "rgba(255, 79, 163, " ? "#FF4FA3" : "#7B2CBF";

        // Draw a heart path
        c.beginPath();
        const x = this.x;
        const y = this.y;
        const size = this.size;
        
        c.moveTo(x, y + size / 4);
        c.quadraticCurveTo(x, y, x + size / 2, y);
        c.quadraticCurveTo(x + size, y, x + size, y + size / 3);
        c.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size / 2, y + size);
        c.quadraticCurveTo(x, y + (size * 2) / 3, x, y + size / 3);
        c.quadraticCurveTo(x, y, x, y + size / 4);
        
        c.fill();
        c.restore();
      }
    }

    class AmbientBalloon {
      x: number = Math.random() * width;
      y: number = height + Math.random() * 200 + 50;
      size: number = Math.random() * 20 + 15;
      speed: number = Math.random() * 0.6 + 0.2;
      color: string = Math.random() > 0.5 
        ? "rgba(255, 79, 163, 0.15)" // Matte neon pink transparent
        : "rgba(123, 44, 191, 0.15)"; // Matte royal purple transparent
      angle: number = Math.random() * Math.PI;

      update() {
        this.y -= this.speed;
        this.angle += 0.01;
        this.x += Math.sin(this.angle) * 0.2;

        if (this.y < -60) {
          this.y = height + 100;
          this.x = Math.random() * width;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.fillStyle = this.color;
        c.strokeStyle = this.color.replace("0.15", "0.3");
        c.lineWidth = 1;
        
        // Draw balloon body
        c.beginPath();
        c.ellipse(this.x, this.y, this.size * 0.75, this.size, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // Draw tie triangle at bottom
        c.beginPath();
        c.moveTo(this.x, this.y + this.size);
        c.lineTo(this.x - 4, this.y + this.size + 6);
        c.lineTo(this.x + 4, this.y + this.size + 6);
        c.closePath();
        c.fill();

        // Draw balloon string
        c.beginPath();
        c.moveTo(this.x, this.y + this.size + 6);
        c.quadraticCurveTo(
          this.x + Math.sin(this.angle) * 10,
          this.y + this.size + 25,
          this.x,
          this.y + this.size + 45
        );
        c.strokeStyle = "rgba(255, 255, 255, 0.08)";
        c.stroke();
        c.restore();
      }
    }

    // Initialize pools
    const stars: Star[] = Array.from({ length: 65 }, () => new Star());
    const hearts: FloatingHeart[] = Array.from({ length: 20 }, () => new FloatingHeart());
    const balloons: AmbientBalloon[] = Array.from({ length: 12 }, () => new AmbientBalloon());

    // Radial Gradient Light Points for the backdrop
    const glowPoints = [
      { x: width * 0.2, y: height * 0.3, vx: 0.2, vy: 0.15, size: 300, color: "rgba(123, 44, 191, 0.25)" },
      { x: width * 0.8, y: height * 0.7, vx: -0.15, vy: -0.2, size: 350, color: "rgba(255, 79, 163, 0.2)" },
      { x: width * 0.5, y: height * 0.5, vx: 0.1, vy: -0.1, size: 250, color: "rgba(79, 163, 255, 0.12)" }
    ];

    const drawGlowBackdrop = (c: CanvasRenderingContext2D) => {
      // Clear with matte black background
      c.fillStyle = "#0D0D0D";
      c.fillRect(0, 0, width, height);

      // Render flowing glowing points
      glowPoints.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;

        // Bounce walls
        if (point.x < 0 || point.x > width) point.vx = -point.vx;
        if (point.y < 0 || point.y > height) point.vy = -point.vy;

        const gradient = c.createRadialGradient(
          point.x,
          point.y,
          0,
          point.x,
          point.y,
          point.size
        );
        gradient.addColorStop(0, point.color);
        gradient.addColorStop(1, "rgba(13, 13, 13, 0)");

        c.fillStyle = gradient;
        c.fillRect(0, 0, width, height);
      });
    };

    // Animation loop
    const tick = () => {
      drawGlowBackdrop(ctx);

      // Stars
      stars.forEach((star) => {
        star.update();
        star.draw(ctx);
      });

      // Balloons
      balloons.forEach((balloon) => {
        balloon.update();
        balloon.draw(ctx);
      });

      // Hearts
      hearts.forEach((heart) => {
        heart.update();
        heart.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="ambient-background"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-50 pointer-events-none block"
    />
  );
}
