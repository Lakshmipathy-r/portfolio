import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  glowColor: string;
  borderColor: string;
  icon: string;
  image: string;
}

const mockProjects: Project[] = [
  {
    id: "SCore",
    title: "S-core",
    subtitle: "A Student freelance platform",
    description:
      "SCORE is a secure, role-based freelancing platform built exclusively for students and verified alumni, solving trust and accessibility issues in traditional freelancing systems.",
    tech: ["React.js", "tailwindCSS","Node.js","Firebase"],
    github: "https://github.com/Lakshmipathy-r/score",
    live: "https://score-lime-iota.vercel.app/",
    glowColor: "rgba(168, 85, 247, 0.25)", // Purple
    borderColor: "rgba(168, 85, 247, 0.4)",
    icon: "database",
    image: "/images/Score.png",
  },
  {
    id: "MV3",
    title: "MV-3",
    subtitle: "A Max Verstappen Fan Page",
    description:
      "An immersive, highly interactive, and cinematic web application celebrating the championship legacy of Max Verstappen and the engineering excellence of Oracle Red Bull Racing.",
    tech: ["TypeScript","Next.js","Frammer-motion","tailwindCSS"],
    github: "https://github.com/Lakshmipathy-r/MV3-Fan_Page",
    live: "https://mv3fan-page.vercel.app/",
    glowColor: "rgba(212, 61, 6, 0.25)", // Cyan
    borderColor: "rgba(212, 6, 6, 0.4)",
    icon: "terminal",
    image: "/images/MV3.jpeg",
  },
  {
    id: "proj-mmt",
    title: "Project Management Tool",
    subtitle: "A Task Management Platform",
    description:
      "A full-featured Project Management Application built using the MERN stack (MongoDB, Express, React, Node.js). Users can create, edit, delete, and filter tasks based on priority and due date.",
    tech: ["MongoDB","Express.js","React.js","Node.js"],
    github: "https://github.com/Lakshmipathy-r/Project-Management-Tool",
    live: "https://example.com",
    glowColor: "rgba(203, 22, 249, 0.25)", // Orange
    borderColor: "rgba(188, 22, 249, 0.4)",
    icon: "insights",
    image: "/images/ProjectManagement.png",
  },
];

export function CosmicProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const cardRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);

  // Responsiveness tracking
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card container
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Update CSS Variables directly on the card to bypass React render passes
    const card = cardRef.current;
    card.style.setProperty('--mouse-x', `${mouseX}px`);
    card.style.setProperty('--mouse-y', `${mouseY}px`);

    // Normalized angles from -0.5 to 0.5
    const normX = (mouseX / width) - 0.5;
    const normY = (mouseY / height) - 0.5;

    // Calculate rotation limits (up to 12 degrees tilt)
    const rx = -normY * 12;
    const ry = normX * 12;
    card.style.setProperty('--rotate-x', `${rx}deg`);
    card.style.setProperty('--rotate-y', `${ry}deg`);

    // Update coordinate text directly in the DOM
    if (coordRef.current) {
      coordRef.current.textContent = `RENDER_COORD: X: ${Math.round(mouseX)}, Y: ${Math.round(mouseY)}`;
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--rotate-x', '0deg');
      cardRef.current.style.setProperty('--rotate-y', '0deg');
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const activeProject = mockProjects[activeIndex];

  return (
    <section id="projects" className="mb-24 px-4 md:px-8 max-w-[1200px] mx-auto pt-20">
      <h2 className="font-sans text-[12px] font-semibold mb-10 tracking-[0.3em] uppercase" style={{ color: '#FA2616' }}>
        03 // SELECTED CREATIONS
      </h2>

      {/* Main Grid Container */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Interlocking Navigation Panel */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h3 className="font-display italic text-4xl md:text-5xl text-white font-normal leading-tight">
              Selected <br />
              <span className="serif-italic text-white/60">creations.</span>
            </h3>
            <p className="font-sans text-sm text-white/40 max-w-sm leading-relaxed font-light">
              Crafting production-ready architectures with high performance, micro-interactions, and visual precision.
            </p>
          </div>

          {/* Interactive Navigation List */}
          <div className="relative flex flex-col gap-3 py-4">
            {/* Glowing timeline conductor track */}
            <div className="absolute left-2.5 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

            {mockProjects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  onClick={() => {
                    setActiveIndex(idx);
                  }}
                  className={`cursor-target flex items-start gap-5 p-4 rounded-2xl border text-left transition-all duration-300 group relative ${
                    isActive
                      ? "bg-white/5 border-white/10 text-white shadow-xl shadow-black/30"
                      : "bg-transparent border-transparent text-white/30 hover:text-white/70 hover:bg-white/[0.01]"
                  }`}
                >
                  {/* Glowing conductor node */}
                  <div className="relative z-10 flex items-center justify-center w-5 h-5 mt-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-white scale-125 glow-node"
                          : "bg-white/20 group-hover:bg-white/40"
                      }`}
                    />
                    {isActive && (
                      <span className="absolute inset-0 rounded-full animate-ping bg-white/20 pointer-events-none" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-white/30">0{idx + 1}</span>
                      <h4 className="font-serif text-[17px] text-white/80 font-medium group-hover:text-white transition-colors">
                        {project.title}
                      </h4>
                    </div>
                    <p className="font-sans text-xs text-white/40 font-light max-w-xs">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Tiny Active Indicator Arrow */}
                  <span
                    className={`material-symbols-outlined text-sm ml-auto mt-2 select-none transition-transform duration-300 ${
                      isActive ? "translate-x-0 text-white" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive Holographic Projection Deck */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="cursor-target col-span-12 lg:col-span-7 flex flex-col justify-between glass-card p-6 md:p-8 rounded-[2.5rem] relative overflow-hidden min-h-[400px] md:min-h-[460px] transform-gpu"
          style={{
            transformStyle: "preserve-3d",
            perspective: 1000,
            boxShadow: `0 30px 60px -20px ${activeProject.glowColor}`,
          }}
        >
          {/* Diagnostic UI readouts: Top Left */}
          <div className="absolute top-5 left-6 flex items-center gap-2 select-none pointer-events-none font-mono text-[8px] text-white/40 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse glow-node" />
            PROJ_SYS: ACTIVE // v3.1.2
          </div>

          {/* Diagnostic UI readouts: Top Right */}
          <div ref={coordRef} className="absolute top-5 right-6 select-none pointer-events-none font-mono text-[8px] text-white/40 tracking-wider">
            RENDER_COORD: X: 0, Y: 0
          </div>

          {/* Dynamic mesh background grid */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:20px_20px] opacity-75 pointer-events-none" />

          {/* Dynamic Laser Coordinate crosshairs tracking the cursor */}
          <div
            className="absolute top-0 bottom-0 w-[1px] bg-white/10 pointer-events-none transition-opacity duration-300"
            style={{ left: "var(--mouse-x, 50%)", opacity: isHovered && !isMobile ? 0.35 : 0 }}
          />
          <div
            className="absolute left-0 right-0 h-[1px] bg-white/10 pointer-events-none transition-opacity duration-300"
            style={{ top: "var(--mouse-y, 50%)", opacity: isHovered && !isMobile ? 0.35 : 0 }}
          />

          {/* Ambient Glow spotlight matching target color tracking mouse */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(350px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${activeProject.glowColor}, transparent 80%)`,
              opacity: isHovered || isMobile ? 1 : 0.4,
            }}
          />

          {/* Center 3D Tilted Graphic Showcase */}
          <div className="flex-1 flex items-center justify-center relative py-6 pointer-events-none">
            <div
              className="w-full max-w-[460px] aspect-[1.6/1] rounded-2xl border overflow-hidden relative shadow-2xl transition-all duration-300"
              style={{
                transformStyle: "preserve-3d",
                transform: isMobile ? "none" : `rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg)) translateZ(${isHovered ? "35px" : "0px"})`,
                transition: isHovered ? "none" : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                borderColor: activeProject.borderColor,
                boxShadow: isHovered 
                  ? `0 20px 40px -10px ${activeProject.glowColor}, inset 0 0 30px rgba(255,255,255,0.05)` 
                  : "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              <motion.img
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1.03 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover select-none"
              />
              {/* Inner ambient frame shadow */}
              <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.85)]" />

              {/* Decorative Scanline Overlay */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[size:100%_4px,6px_100%] opacity-50" />
            </div>
          </div>

          {/* Diagnostic UI readouts: Bottom Left */}
          <div className="absolute bottom-5 left-6 select-none pointer-events-none font-mono text-[8px] text-white/30 tracking-wider">
            MATRIX: LOCKED // 60fps_STABLE
          </div>

          {/* Diagnostic UI readouts: Bottom Right */}
          <div className="absolute bottom-5 right-6 select-none pointer-events-none font-mono text-[8px] text-white/30 tracking-wider">
            TILT_AXIS: TRACKING // GPU_3D_ACTIVE
          </div>
        </div>

      </div>

      {/* Floating Description Details & CTAs (morphing with AnimatePresence) */}
      <div className="mt-8 glass-card rounded-[2rem] p-8 relative overflow-hidden">
        {/* Accent flare */}
        <div
          className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full blur-[60px] pointer-events-none transition-all duration-500"
          style={{ background: activeProject.glowColor }}
        />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="space-y-4 max-w-2xl text-left">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-xl text-white/80">
                  {activeProject.icon}
                </span>
                <h4 className="font-display italic text-2xl md:text-3xl text-white font-normal">
                  {activeProject.title}
                </h4>
                <div className="flex flex-wrap gap-2 ml-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 bg-white/5 border border-white/5 rounded-full text-white/50 font-mono text-[8px] tracking-wider uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-sans text-sm text-white/50 leading-relaxed font-light">
                {activeProject.description}
              </p>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="cursor-target w-full sm:w-auto px-7 py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-sans text-xs font-semibold flex items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md"
              >
                <img
                  src="https://cdn.simpleicons.org/github/white"
                  alt="GitHub"
                  className="w-4 h-4 object-contain"
                />
                GitHub Code
              </a>
              <a
                href={activeProject.live}
                target="_blank"
                rel="noreferrer"
                className="cursor-target w-full sm:w-auto px-7 py-3 rounded-full bg-white text-bg hover:bg-white/90 font-sans text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-lg shadow-white/5"
              >
                Live Demo
                <span className="material-symbols-outlined text-sm">arrow_outward</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global View More on GitHub CTA */}
      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/Lakshmipathy-r"
          target="_blank"
          rel="noreferrer"
          className="cursor-target inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/5 text-white/50 hover:text-white transition-all duration-300 font-sans text-xs font-medium group"
        >
          <span>View more projects on GitHub</span>
          <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
            arrow_right_alt
          </span>
        </a>
      </div>
    </section>
  );
}
