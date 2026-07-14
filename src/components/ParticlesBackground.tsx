import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  originalOpacity: number;
  opacity: number;
}

export const ParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Pre-allocated static color strings to prevent string allocations in animation frames
    const colors = [
      "rgb(255, 255, 255)",       // White
      "rgb(137, 170, 204)",       // Accent light blue (#89AACC)
      "rgb(78, 133, 191)",        // Accent medium blue (#4E85BF)
      "rgb(200, 210, 225)",       // Soft gray-blue
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const width = canvas.width;
      const height = canvas.height;
      
      // Determine particle count based on screen size (responsive)
      const count = width < 768 ? 40 : 100;

      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 1.2 + 0.6; // 0.6px to 1.8px
        const originalOpacity = Math.random() * 0.35 + 0.15; // 0.15 to 0.5 opacity
        
        // Pick color pattern: 70% white, 30% accent blues
        const colorBase = Math.random() < 0.7 ? colors[0] : colors[Math.floor(Math.random() * (colors.length - 1)) + 1];

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.15, // Very slow horizontal speed
          vy: (Math.random() - 0.5) * 0.15 - 0.05, // Slow upward drift
          radius,
          color: colorBase,
          originalOpacity,
          opacity: originalOpacity,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;

      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around screen boundaries
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Mouse interaction (repulsion)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140; // Proximity distance

          if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            // Push particle away slightly
            const forceX = (dx / dist) * force * 0.8;
            const forceY = (dy / dist) * force * 0.8;
            p.x += forceX;
            p.y += forceY;
            // Slightly increase opacity near mouse for a glowing effect
            p.opacity = Math.min(0.8, p.originalOpacity + force * 0.3);
          } else {
            // Decay back to original opacity
            p.opacity = p.opacity > p.originalOpacity 
              ? p.opacity - 0.01 
              : p.originalOpacity;
          }
        } else {
          p.opacity = p.originalOpacity;
        }

        // Draw particle utilizing GPU-friendly canvas alpha states rather than string allocations
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
};
