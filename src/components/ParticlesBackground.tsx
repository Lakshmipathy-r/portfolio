import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
  originalOpacity: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  maxOpacity: number;
  size: number;
  life: number;
  maxLife: number;
}

export const ParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef  = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];

    // Pre-allocated static color palette (Cosmic / Space theme)
    const colors = [
      "rgb(255, 255, 255)",       // Crisp White
      "rgb(250, 38, 22)",         // Highlight Red accent (#FA2616)
      "rgb(0, 223, 216)",         // Cyan/Teal accent
      "rgb(180, 215, 255)",       // Diamond Light Blue
      "rgb(255, 225, 180)",       // Warm Star Gold
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      const width = canvas.width;
      const height = canvas.height;

      // Higher density for space feel (180 stars on desktop, 70 on mobile)
      const count = width < 768 ? 70 : 180;

      for (let i = 0; i < count; i++) {
        // Star sizes: dust (0.7px) to visible stars (2.2px)
        const rand = Math.random();
        const baseRadius = rand > 0.92 ? Math.random() * 0.8 + 1.6 : rand > 0.7 ? Math.random() * 0.5 + 1.0 : Math.random() * 0.4 + 0.7;
        const originalOpacity = Math.random() * 0.26 + 0.12; // 0.12 to 0.38 opacity (perfect sweet spot)

        // Color weighting: 65% White, 15% Cyan, 10% Gold, 5% Diamond Blue, 5% Red accent
        let colorIndex = 0;
        const colorRand = Math.random();
        if (colorRand > 0.95) colorIndex = 1;      // Red accent
        else if (colorRand > 0.80) colorIndex = 2; // Cyan
        else if (colorRand > 0.70) colorIndex = 4; // Gold
        else if (colorRand > 0.65) colorIndex = 3; // Diamond Blue

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.2, // Drift velocity
          vy: (Math.random() - 0.5) * 0.2 - 0.05,
          baseRadius,
          radius: baseRadius,
          color: colors[colorIndex],
          originalOpacity,
          opacity: originalOpacity,
          twinkleSpeed: Math.random() * 0.03 + 0.008,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnShootingStar = () => {
      if (Math.random() < 0.015 && shootingStars.length < 2) { // 1.5% chance per frame
        const width = canvas.width;
        const height = canvas.height;
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.4,
          length: Math.random() * 80 + 60,
          speed: Math.random() * 8 + 6,
          angle: (Math.PI / 4) + (Math.random() - 0.5) * 0.2, // ~45 deg downward slope
          opacity: 0,
          maxOpacity: Math.random() * 0.7 + 0.3,
          size: Math.random() * 1.5 + 1,
          life: 0,
          maxLife: Math.random() * 30 + 30,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;

      // ── 1. DRAW CONSTELLATION LINES (ONLY WHEN ATTRACTED NEAR MOUSE) ──
      const connectDist = 120;
      const mouseRadius = 180;

      if (mouse.x !== null && mouse.y !== null) {
        for (let i = 0; i < stars.length; i++) {
          const mdx = mouse.x - stars[i].x;
          const mdy = mouse.y - stars[i].y;
          const distMouseI = Math.sqrt(mdx * mdx + mdy * mdy);

          // Only calculate lines for stars attracted near mouse
          if (distMouseI < mouseRadius) {
            for (let j = i + 1; j < stars.length; j++) {
              const mdxJ = mouse.x - stars[j].x;
              const mdyJ = mouse.y - stars[j].y;
              const distMouseJ = Math.sqrt(mdxJ * mdxJ + mdyJ * mdyJ);

              if (distMouseJ < mouseRadius) {
                const dx = stars[i].x - stars[j].x;
                const dy = stars[i].y - stars[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectDist) {
                  const forceRatio = 1 - Math.min(distMouseI, distMouseJ) / mouseRadius;
                  const lineAlpha = (1 - dist / connectDist) * 0.35 * forceRatio;
                  ctx.strokeStyle = "rgba(255, 255, 255, " + lineAlpha + ")";
                  ctx.lineWidth = 0.7;
                  ctx.beginPath();
                  ctx.moveTo(stars[i].x, stars[i].y);
                  ctx.lineTo(stars[j].x, stars[j].y);
                  ctx.stroke();
                }
              }
            }
          }
        }
      }

      // ── 2. UPDATE & DRAW STARS ──
      stars.forEach((s) => {
        // Move star slightly
        s.x += s.vx;
        s.y += s.vy;

        // Wrap boundaries
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        // Natural Twinkle oscillation
        s.twinklePhase += s.twinkleSpeed;
        const twinkleFactor = Math.sin(s.twinklePhase) * 0.15;

        // Mouse Interaction (Gravitational Attraction + Bright Glow)
        let targetOpacity = s.originalOpacity + twinkleFactor;
        let targetRadius = s.baseRadius;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - s.x;
          const dy = mouse.y - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const mouseRadius = 180;

          if (dist < mouseRadius) {
            const force = (mouseRadius - dist) / mouseRadius;
            
            // Subtle pull towards cursor (magnetic effect)
            s.x += (dx / dist) * force * 1.2;
            s.y += (dy / dist) * force * 1.2;

            targetOpacity = Math.min(0.55, s.originalOpacity + force * 0.3);
            targetRadius = s.baseRadius * (1 + force * 1.2); // Grow radius near cursor

            // Draw interactive laser/constellation line to mouse
            ctx.strokeStyle = `rgba(250, 38, 22, ${force * 0.35})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        s.opacity = targetOpacity;
        s.radius = targetRadius;

        // Draw Glow Ring for larger/brighter stars
        if (s.baseRadius > 1.2 || s.opacity > 0.4) {
          ctx.globalAlpha = s.opacity * 0.18;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Core Star
        ctx.globalAlpha = Math.max(0.05, Math.min(0.55, s.opacity));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── 3. SHOOTING STARS ANIMATION ──
      spawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life++;

        // Fade in & out
        if (ss.life < ss.maxLife * 0.3) {
          ss.opacity = (ss.life / (ss.maxLife * 0.3)) * ss.maxOpacity;
        } else {
          ss.opacity = (1 - (ss.life - ss.maxLife * 0.3) / (ss.maxLife * 0.7)) * ss.maxOpacity;
        }

        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;

        const tailX = ss.x - Math.cos(ss.angle) * ss.length;
        const tailY = ss.y - Math.sin(ss.angle) * ss.length;

        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity})`);
        grad.addColorStop(0.3, `rgba(0, 223, 216, ${ss.opacity * 0.6})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = ss.size;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (ss.life >= ss.maxLife || ss.x > canvas.width || ss.y > canvas.height) {
          shootingStars.splice(i, 1);
        }
      }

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
