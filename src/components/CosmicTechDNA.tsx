import { useState, useEffect } from "react";
import type { IconType } from "react-icons";
import { ThreeSun } from "./ThreeSun";
import { 
  SiHtml5, 
  SiCss, 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiNextdotjs, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiFirebase, 
  SiPython, 
  SiGit, 
  SiGithub,
  SiVercel,
  SiNetlify,
  SiMysql
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

interface TechItem {
  name: string;
  icon: IconType;
  color: string;
  radius: number;
  angle: number;
  duration: number;
  category: string;
  role: string;
  description: string;
}

const techStack: TechItem[] = [
  { name: "HTML5",      icon: SiHtml5,      color: "#E34F26", radius: 90,  angle: 0,   duration: 16, category: "Core Engine // Structure",        role: "Standard markup schema.",              description: "The semantic backbone of the modern web, rendering standardized document trees." },
  { name: "CSS3",       icon: SiCss,        color: "#1572B6", radius: 90,  angle: 120, duration: 16, category: "Core Engine // Styling",          role: "Layout & visual systems.",             description: "Cascading stylesheets defining layout structures, CSS variables, and fluid typography constraints." },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", radius: 90,  angle: 240, duration: 16, category: "Core Engine // Logic",            role: "Client-side execution.",               description: "High-level, lightweight, prototype-based scripting engine powering frontend browser execution." },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", radius: 155, angle: 0,   duration: 26, category: "Frontend // Safety",              role: "Static compilation checks.",           description: "Strict syntactical superset of JavaScript, resolving runtime type safety at compilation." },
  { name: "React",      icon: SiReact,      color: "#61DAFB", radius: 155, angle: 90,  duration: 26, category: "Frontend // Framework",           role: "Declarative component trees.",         description: "Component-driven rendering engine utilizing a state-synchronized Virtual DOM mapping." },
  { name: "Next.js",    icon: SiNextdotjs,  color: "#FFFFFF", radius: 155, angle: 180, duration: 26, category: "Frontend // Meta-Framework",      role: "Server-side routing & hybrid builds.", description: "Production-ready system orchestrating server rendering, dynamic routing, and server actions." },
  { name: "VS Code",    icon: VscVscode,    color: "#007ACC", radius: 155, angle: 270, duration: 26, category: "Development // IDE",              role: "Development workspace environment.",   description: "Source code conductor equipped with direct language server engines, debuggers, and terminal systems." },
  { name: "Node.js",    icon: SiNodedotjs,  color: "#339933", radius: 220, angle: 0,   duration: 36, category: "Backend // Runtime",              role: "Server execution environment.",        description: "V8-powered asynchronous, event-driven JavaScript server runtime executing system workloads." },
  { name: "Express",    icon: SiExpress,    color: "#FFFFFF", radius: 220, angle: 72,  duration: 36, category: "Backend // API Server",           role: "HTTP protocol routing.",               description: "Minimalist and flexible web framework for drafting high-speed HTTP routing and middleware endpoints." },
  { name: "MySQL",      icon: SiMysql,      color: "#4479A1", radius: 220, angle: 144, duration: 36, category: "Data // Relational Database",     role: "Transactional storage.",               description: "Relational database server executing optimized query transactions with strict schema structures." },
  { name: "MongoDB",    icon: SiMongodb,    color: "#47A248", radius: 220, angle: 216, duration: 36, category: "Data // NoSQL Document",          role: "Flexible scale storage.",              description: "JSON-like document store optimized for high-volume reads, writes, and fluid schemas." },
  { name: "Firebase",   icon: SiFirebase,   color: "#FFCA28", radius: 220, angle: 288, duration: 36, category: "Backend // Serverless",           role: "Real-time BaaS platform.",             description: "Google's backend-as-a-service suite managing real-time databases, auth states, and cloud assets." },
  { name: "Python",     icon: SiPython,     color: "#3776AB", radius: 285, angle: 0,   duration: 46, category: "Scripting // Language",           role: "Data processing & modeling.",          description: "High-level general-purpose scripting language power for analytics models and tools." },
  { name: "Git",        icon: SiGit,        color: "#F05032", radius: 285, angle: 72,  duration: 46, category: "DevOps // Version Control",       role: "Distributed source history.",          description: "System tracking branch histories, file differentials, and workspace staging." },
  { name: "GitHub",     icon: SiGithub,     color: "#FFFFFF", radius: 285, angle: 144, duration: 46, category: "DevOps // Collaboration",         role: "Cloud repository host.",               description: "Enterprise workspace hosting source trees, pull requests, issue trackers, and automated CI runners." },
  { name: "Vercel",     icon: SiVercel,     color: "#FFFFFF", radius: 285, angle: 216, duration: 46, category: "DevOps // Deployment",            role: "Edge serverless cloud.",               description: "Managed hosting optimizing asset CDN distribution and automated preview branch pipelines." },
  { name: "Netlify",    icon: SiNetlify,    color: "#00C7B7", radius: 285, angle: 288, duration: 46, category: "DevOps // Deployment",            role: "Static CDN host.",                     description: "Automation server building, packaging, and hosting lightweight client static bundles." },
];

/* ─── Font helpers ─── */
const JB  = "'JetBrains Mono', monospace";
const SG  = "'Space Grotesk', sans-serif";
const DMS = "'DM Sans', sans-serif";

function TechDetailCard({
  tech,
  isMobile,
  onClose,
}: {
  tech: TechItem;
  isMobile?: boolean;
  onClose?: () => void;
}) {
  return (
    <div
      className={
        isMobile
          ? "rounded-2xl border p-5 text-left transition-all duration-300"
          : "absolute bottom-5 right-5 w-72 rounded-2xl border p-4 z-50 pointer-events-none transition-all duration-300"
      }
      style={{
        borderColor: `${tech.color}45`,
        background: `radial-gradient(135deg, ${tech.color}14 0%, rgba(6,6,6,0.98) 65%)`,
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`${isMobile ? "w-12 h-12" : "w-10 h-10"} rounded-xl flex items-center justify-center shrink-0`}
            style={{ background: `${tech.color}18`, boxShadow: `0 0 20px ${tech.color}20` }}
          >
            <tech.icon
              className={isMobile ? "w-6 h-6" : "w-5 h-5"}
              style={{ color: tech.color, filter: `drop-shadow(0 0 6px ${tech.color}90)` }}
            />
          </div>
          <div>
            <p
              className={`${isMobile ? "text-[18px]" : "text-[15px]"} font-bold text-white leading-tight tracking-tight`}
              style={{ fontFamily: SG }}
            >
              {tech.name}
            </p>
            <p
              className="text-[9px] uppercase mt-0.5"
              style={{ fontFamily: JB, letterSpacing: "0.16em", color: `${tech.color}cc` }}
            >
              {tech.category}
            </p>
          </div>
        </div>

        {isMobile && onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 hover:border-white/30 hover:text-white cursor-pointer"
            style={{
              fontFamily: JB,
              fontSize: "14px",
              borderColor: "rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.35)",
            }}
            aria-label="Close panel"
          >
            ×
          </button>
        )}
      </div>

      <div
        className="h-px mb-3"
        style={{ background: `linear-gradient(90deg, ${tech.color}45, rgba(255,255,255,0.04), transparent)` }}
      />

      <p className="text-[10px] mb-2 leading-snug" style={{ fontFamily: JB }}>
        <span style={{ color: "rgba(255,255,255,0.22)" }}>role // </span>
        <span style={{ color: "rgba(255,255,255,0.65)" }}>{tech.role}</span>
      </p>

      <p
        className={isMobile ? "text-[13px] leading-[1.7]" : "text-[12px] leading-relaxed"}
        style={{ fontFamily: DMS, color: "rgba(255,255,255,0.65)" }}
      >
        {tech.description}
      </p>
    </div>
  );
}

export function CosmicTechDNA() {
  const orbitRadii = [90, 155, 220, 285];
  const [scale, setScale]               = useState(1);
  const [isMobile, setIsMobile]         = useState(false);
  const [activeItem, setActiveItem]     = useState<TechItem | null>(null);
  const [hoveredOrbit, setHoveredOrbit] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      if      (w < 360)  setScale(0.46);
      else if (w < 420)  setScale(0.50);
      else if (w < 480)  setScale(0.56);
      else if (w < 640)  setScale(0.64);
      else if (w < 768)  setScale(0.74);
      else if (w < 1024) setScale(0.82);
      else               setScale(1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const dismiss = () => { setActiveItem(null); setHoveredOrbit(null); };

  const orbitH =
    !isMobile ? (scale < 0.9 ? "580px" : "660px")
    : scale < 0.52 ? "420px"
    : scale < 0.58 ? "460px"
    : scale < 0.66 ? "510px"
    :                "570px";

  const nameFS  = Math.round(10 / scale);
  const nameBot = Math.round(22 / scale);

  return (
    <section
      id="tech-dna"
      className="mb-20 px-4 md:px-8 max-w-[1200px] mx-auto py-12 text-center select-none"
    >
      <h2
        className="text-[11px] font-semibold mb-8 tracking-[0.35em] uppercase"
        style={{ color: "#FA2616", fontFamily: SG }}
      >
        04 // TECH UNIVERSE
      </h2>

      {/* ORBIT CONTAINER */}
      <div
        className="relative w-full flex items-center justify-center overflow-hidden rounded-[2.5rem] bg-black/10 border border-white/5 transition-all duration-500"
        style={{ height: orbitH }}
        onClick={isMobile ? dismiss : undefined}
      >
        {/* Radar lines */}
        <div className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
          <div className="absolute left-1/2 top-0 bottom-0 border-l border-white" />
          <div className="absolute top-1/2 left-0 right-0 border-t border-white" />
          <div className="absolute left-1/2 top-1/2 w-[120%] h-[120%] border-t border-white -translate-x-1/2 -translate-y-1/2 rotate-45" />
          <div className="absolute left-1/2 top-1/2 w-[120%] h-[120%] border-t border-white -translate-x-1/2 -translate-y-1/2 -rotate-45" />
          <div className="absolute left-1/2 top-1/2 w-[440px] h-[440px] border border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Ambient glow */}
        <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5 blur-[100px] pointer-events-none" />

        {/* Scaled solar system */}
        <div
          className="relative flex items-center justify-center z-10 transition-transform duration-500"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Orbit rings */}
          {orbitRadii.map((r, idx) => (
            <div
              key={idx}
              className={`orbit-ring transition-all duration-700 ${
                hoveredOrbit === idx
                  ? "border-solid shadow-[0_0_20px_rgba(251,146,60,0.15)]"
                  : "border-dashed"
              }`}
              style={{
                width:       `${r * 2}px`,
                height:      `${r * 2}px`,
                borderColor: hoveredOrbit === idx
                  ? "rgba(251,146,60,0.3)"
                  : "rgba(255,255,255,0.05)",
              }}
            />
          ))}

          {/* Sun core */}
          <div className="relative z-40 flex items-center justify-center">
            <div className="absolute w-32 h-32 rounded-full bg-orange-500/15 blur-[20px] pointer-events-none" />
            <div className="absolute w-40 h-40 rounded-full bg-yellow-500/5  blur-[35px] pointer-events-none" />
            <div className="cursor-target w-28 h-28 rounded-full border border-white/10 bg-black/60 flex flex-col items-center justify-center glow-node relative overflow-visible cursor-pointer hover:scale-105 transition-all duration-500 group">
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <ThreeSun />
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/10 rounded-full">
                <span
                  className="text-[9px] text-white/90 uppercase font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                  style={{ fontFamily: JB, letterSpacing: "0.3em" }}
                >
                  Core
                </span>
              </div>
              <div className="absolute -inset-2 rounded-full border border-orange-500/10 animate-pulse pointer-events-none" />
            </div>
          </div>

          {/* Orbiting planets */}
          {techStack.map((tech) => {
            const isActive = activeItem?.name === tech.name;
            const orbitIdx = orbitRadii.indexOf(tech.radius);
            return (
              <div key={tech.name} className="orbit-item-container absolute left-1/2 top-1/2 w-0 h-0">
                <div
                  className="absolute left-1/2 top-1/2 w-0 h-0 animate-orbit-cw"
                  style={{ animationDuration: `${tech.duration}s` }}
                >
                  <div
                    className="absolute pointer-events-auto"
                    style={{ transform: `rotate(${tech.angle}deg) translate(${tech.radius}px)` }}
                  >
                    <div className="animate-orbit-ccw" style={{ animationDuration: `${tech.duration}s` }}>
                      <div
                        className="cursor-target rounded-full border flex flex-col items-center justify-center shadow-2xl hover:scale-125 transition-all duration-300 cursor-pointer w-14 h-14 relative group"
                        style={{
                          transform:   `rotate(${-tech.angle}deg)`,
                          background:  `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08) 0%, rgba(10,10,10,0.95) 75%)`,
                          borderColor: isActive ? tech.color : "rgba(255,255,255,0.08)",
                          boxShadow:   isActive ? `0 0 22px ${tech.color}50` : "none",
                        }}
                        onMouseEnter={() => { if (!isMobile) { setActiveItem(tech); setHoveredOrbit(orbitIdx); } }}
                        onMouseLeave={() => { if (!isMobile) { setActiveItem(null);  setHoveredOrbit(null); } }}
                        onClick={(e) => {
                          if (isMobile) {
                            e.stopPropagation();
                            setActiveItem(isActive ? null : tech);
                            setHoveredOrbit(isActive ? null : orbitIdx);
                          }
                        }}
                      >
                        {tech.name === "TypeScript" && (
                          <div className="absolute inset-0 rounded-full border-t border-b border-blue-400/30 scale-135 rotate-[20deg] pointer-events-none" />
                        )}
                        {tech.name === "React" && (
                          <div className="absolute inset-0 rounded-full border border-white/5 scale-[1.35] animate-spin pointer-events-none" style={{ animationDuration: "4s" }}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400" />
                          </div>
                        )}
                        {tech.name === "Node.js" && (
                          <div className="absolute inset-0 rounded-full border border-white/5 scale-[1.35] animate-spin pointer-events-none" style={{ animationDuration: "5s", animationDirection: "reverse" }}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-500" />
                          </div>
                        )}

                        <tech.icon
                          className="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110"
                          style={{
                            color:  tech.color,
                            filter: isActive ? `drop-shadow(0 0 6px ${tech.color})` : "none",
                          }}
                        />

                        <span
                          className="absolute left-1/2 font-bold uppercase whitespace-nowrap transition-all duration-300"
                          style={{
                            fontFamily:    JB,
                            fontSize:      `${nameFS}px`,
                            letterSpacing: "0.08em",
                            bottom:        `-${nameBot}px`,
                            transform:     "translateX(-50%)",
                            color:         isActive ? tech.color : "rgba(255,255,255,0.4)",
                            textShadow:    isActive ? `0 0 12px ${tech.color}` : "none",
                          }}
                        >
                          {tech.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop info panel */}
        {!isMobile && activeItem && <TechDetailCard tech={activeItem} />}

        {/* Mobile orbit hint */}
        {isMobile && !activeItem && (
          <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1.5 pointer-events-none">
            <div className="w-1 h-1 rounded-full bg-white/20 animate-pulse" />
            <p
              className="text-white/20 uppercase"
              style={{ fontFamily: JB, fontSize: "9px", letterSpacing: "0.25em" }}
            >
              tap a planet
            </p>
          </div>
        )}
      </div>

      {/* Mobile info panel */}
      {isMobile && activeItem && (
        <div className="mt-3 transition-all duration-500">
          <TechDetailCard tech={activeItem} isMobile onClose={dismiss} />
        </div>
      )}
    </section>
  );
}
