class ConfettiEngine {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Array<{
    x: number;
    y: number;
    size: number;
    color: string;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;
    alpha: number;
    shape: 'circle' | 'square' | 'triangle';
  }> = [];
  private isRaining = false;
  private animationId: number | null = null;

  constructor() {
    // Client-side initialization
    if (typeof window !== "undefined") {
      this.initCanvas();
    }
  }

  private initCanvas() {
    if (this.canvas) return;

    this.canvas = document.createElement("canvas");
    this.canvas.style.position = "fixed";
    this.canvas.style.top = "0";
    this.canvas.style.left = "0";
    this.canvas.style.width = "100vw";
    this.canvas.style.height = "100vh";
    this.canvas.style.pointerEvents = "none";
    this.canvas.style.zIndex = "999";
    this.canvas.id = "global-confetti-canvas";

    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;

    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");

    window.addEventListener("resize", () => {
      if (this.canvas) {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
      }
    });
  }

  // Generate random birthday theme colors (pinks, purples, golds, white)
  private getRandomColor(): string {
    const colors = [
      "#FF4FA3", // Neon Pink
      "#7B2CBF", // Royal Purple
      "#E0B0FF", // Mauve
      "#FFB6C1", // Light Pink
      "#FFD700", // Metallic Gold
      "#E5A3FF", // Lilac
      "#FFFFFF"  // Sparkle White
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  // Trigger a localized blast of confetti (e.g., when a balloon pops or gift opens)
  public burst(startX: number, startY: number, count = 30) {
    this.initCanvas();
    if (!this.ctx || !this.canvas) return;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 8 + 4;
      const shapes: Array<'circle' | 'square' | 'triangle'> = ['circle', 'square', 'triangle'];
      
      this.particles.push({
        x: startX,
        y: startY,
        size: Math.random() * 8 + 6,
        color: this.getRandomColor(),
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 2, // slight upward boost
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        alpha: 1.0,
        shape: shapes[Math.floor(Math.random() * shapes.length)]
      });
    }

    this.startLoop();
  }

  // Start continuous rain of confetti (e.g., after candles are blown or final celebration)
  public startRain() {
    this.initCanvas();
    this.isRaining = true;
    this.startLoop();
  }

  // Stop continuous rain
  public stopRain() {
    this.isRaining = false;
  }

  private startLoop() {
    if (this.animationId !== null) return;

    const loop = () => {
      if (!this.ctx || !this.canvas) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Handle continuous rain generation
      if (this.isRaining && this.particles.length < 150) {
        const shapes: Array<'circle' | 'square' | 'triangle'> = ['circle', 'square', 'triangle'];
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: -20,
          size: Math.random() * 8 + 6,
          color: this.getRandomColor(),
          vx: (Math.random() - 0.5) * 2,
          vy: Math.random() * 3 + 2,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 4,
          alpha: 1.0,
          shape: shapes[Math.floor(Math.random() * shapes.length)]
        });
      }

      // Update & Draw particles
      this.particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // Gravity
        p.vx *= 0.98; // Air resistance
        p.rotation += p.rotationSpeed;
        
        // Decay burst particles, but keep rain particles fully opaque until near bottom
        if (!this.isRaining || p.y > this.canvas!.height * 0.7) {
          p.alpha -= 0.015;
        }

        // Remove off-screen/dead particles
        if (p.alpha <= 0 || p.y > this.canvas!.height + 20 || p.x < -20 || p.x > this.canvas!.width + 20) {
          this.particles.splice(index, 1);
          return;
        }

        // Draw particle
        this.ctx!.save();
        this.ctx!.globalAlpha = Math.max(0, p.alpha);
        this.ctx!.fillStyle = p.color;
        this.ctx!.translate(p.x, p.y);
        this.ctx!.rotate((p.rotation * Math.PI) / 180);

        if (p.shape === 'circle') {
          this.ctx!.beginPath();
          this.ctx!.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          this.ctx!.fill();
        } else if (p.shape === 'triangle') {
          this.ctx!.beginPath();
          this.ctx!.moveTo(0, -p.size / 2);
          this.ctx!.lineTo(p.size / 2, p.size / 2);
          this.ctx!.lineTo(-p.size / 2, p.size / 2);
          this.ctx!.closePath();
          this.ctx!.fill();
        } else {
          // Square
          this.ctx!.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        }

        this.ctx!.restore();
      });

      if (this.particles.length === 0 && !this.isRaining) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.animationId = null;
        return;
      }

      this.animationId = requestAnimationFrame(loop);
    };

    this.animationId = requestAnimationFrame(loop);
  }
}

export const confetti = new ConfettiEngine();
export default confetti;
