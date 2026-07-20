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
  // Orbit 1: Web Fundamentals (Inner)
  { 
    name: "HTML5", 
    icon: SiHtml5, 
    color: "#E34F26", 
    radius: 90, 
    angle: 0, 
    duration: 16,
    category: "Core Engine // Structure",
    role: "Standard markup schema.",
    description: "The semantic backbone of the modern web, rendering standardized document trees."
  },
  { 
    name: "CSS3", 
    icon: SiCss, 
    color: "#1572B6", 
    radius: 90, 
    angle: 120, 
    duration: 16,
    category: "Core Engine // Styling",
    role: "Layout & visual systems.",
    description: "Cascading stylesheets defining layout structures, CSS variables, and fluid typography constraints."
  },
  { 
    name: "JavaScript", 
    icon: SiJavascript, 
    color: "#F7DF1E", 
    radius: 90, 
    angle: 240, 
    duration: 16,
    category: "Core Engine // Logic",
    role: "Client-side execution.",
    description: "High-level, lightweight, prototype-based scripting engine powering frontend browser execution."
  },

  // Orbit 2: Frontend Powerhouse
  { 
    name: "TypeScript", 
    icon: SiTypescript, 
    color: "#3178C6", 
    radius: 155, 
    angle: 0, 
    duration: 26,
    category: "Frontend // Safety",
    role: "Static compilation checks.",
    description: "Strict syntactical superset of JavaScript, resolving runtime type safety at compilation."
  },
  { 
    name: "React", 
    icon: SiReact, 
    color: "#61DAFB", 
    radius: 155, 
    angle: 90, 
    duration: 26,
    category: "Frontend // Framework",
    role: "Declarative component trees.",
    description: "Component-driven rendering engine utilizing a state-synchronized Virtual DOM mapping."
  },
  { 
    name: "Next.js", 
    icon: SiNextdotjs, 
    color: "#FFFFFF", 
    radius: 155, 
    angle: 180, 
    duration: 26,
    category: "Frontend // Meta-Framework",
    role: "Server-side routing & hybrid builds.",
    description: "Production-ready system orchestrating server rendering, dynamic routing, and server actions."
  },
  { 
    name: "VS Code", 
    icon: VscVscode, 
    color: "#007ACC", 
    radius: 155, 
    angle: 270, 
    duration: 26,
    category: "Development // IDE",
    role: "Development workspace environment.",
    description: "Source code conductor equipped with direct language server engines, debuggers, and terminal systems."
  },

  // Orbit 3: Backend & Data
  { 
    name: "Node.js", 
    icon: SiNodedotjs, 
    color: "#339933", 
    radius: 220, 
    angle: 0, 
    duration: 36,
    category: "Backend // Runtime",
    role: "Server execution environment.",
    description: "V8-powered asynchronous, event-driven JavaScript server runtime executing system workloads."
  },
  { 
    name: "Express", 
    icon: SiExpress, 
    color: "#FFFFFF", 
    radius: 220, 
    angle: 72, 
    duration: 36,
    category: "Backend // API Server",
    role: "HTTP protocol routing.",
    description: "Minimalist and flexible web framework for drafting high-speed HTTP routing and middleware endpoints."
  },
  { 
    name: "MySQL", 
    icon: SiMysql, 
    color: "#4479A1", 
    radius: 220, 
    angle: 144, 
    duration: 36,
    category: "Data // Relational Database",
    role: "Transactional storage.",
    description: "Relational database server executing optimized query transactions with strict schema structures."
  },
  { 
    name: "MongoDB", 
    icon: SiMongodb, 
    color: "#47A248", 
    radius: 220, 
    angle: 216, 
    duration: 36,
    category: "Data // NoSQL Document",
    role: "Flexible scale storage.",
    description: "JSON-like document store optimized for high-volume reads, writes, and fluid schemas."
  },
  { 
    name: "Firebase", 
    icon: SiFirebase, 
    color: "#FFCA28", 
    radius: 220, 
    angle: 288, 
    duration: 36,
    category: "Backend // Serverless",
    role: "Real-time BaaS platform.",
    description: "Google's backend-as-a-service suite managing real-time databases, auth states, and cloud assets."
  },

  // Orbit 4: Tooling & Languages
  { 
    name: "Python", 
    icon: SiPython, 
    color: "#3776AB", 
    radius: 285, 
    angle: 0, 
    duration: 46,
    category: "Scripting // Language",
    role: "Data processing & modeling.",
    description: "High-level general-purpose scripting language power for analytics models and tools."
  },
  { 
    name: "Git", 
    icon: SiGit, 
    color: "#F05032", 
    radius: 285, 
    angle: 72, 
    duration: 46,
    category: "DevOps // Version Control",
    role: "Distributed source history.",
    description: "System tracking branch histories, file differentials, and workspace staging."
  },
  { 
    name: "GitHub", 
    icon: SiGithub, 
    color: "#FFFFFF", 
    radius: 285, 
    angle: 144, 
    duration: 46,
    category: "DevOps // Collaboration",
    role: "Cloud repository host.",
    description: "Enterprise workspace hosting source trees, pull requests, issue trackers, and automated CI runners."
  },
  { 
    name: "Vercel", 
    icon: SiVercel, 
    color: "#FFFFFF", 
    radius: 285, 
    angle: 216, 
    duration: 46,
    category: "DevOps // Deployment",
    role: "Edge serverless cloud.",
    description: "Managed hosting optimizing asset CDN distribution and automated preview branch pipelines."
  },
  { 
    name: "Netlify", 
    icon: SiNetlify, 
    color: "#00C7B7", 
    radius: 285, 
    angle: 288, 
    duration: 46,
    category: "DevOps // Deployment",
    role: "Static CDN host.",
    description: "Automation server building, packaging, and hosting lightweight client static bundles."
  },
];

export function CosmicTechDNA() {
  const orbitRadii = [90, 155, 220, 285];
  const [scale, setScale] = useState(1);
  const [hoveredItem, setHoveredItem] = useState<TechItem | null>(null);
  const [hoveredOrbit, setHoveredOrbit] = useState<number | null>(null);

  // Dynamic scale calculation for absolute circular orbits responsiveness
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 400) {
        setScale(0.44);
      } else if (width < 480) {
        setScale(0.50);
      } else if (width < 640) {
        setScale(0.62);
      } else if (width < 768) {
        setScale(0.72);
      } else if (width < 1024) {
        setScale(0.82);
      } else {
        setScale(1);
      }
    };
    handleResize(); // Initial trigger
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Set container box height proportionally
  const containerHeight = scale < 0.6 ? "420px" : scale < 0.8 ? "520px" : "660px";



  return (
    <section id="tech-dna" className="mb-20 px-4 md:px-8 max-w-[1200px] mx-auto py-12 text-center select-none">
      <h2 className="font-sans text-[12px] font-semibold mb-8 tracking-[0.3em] uppercase" style={{ color: '#FA2616' }}>
        04 // TECH UNIVERSE
      </h2>
      
      {/* Tighter container box height with dynamic height scaling */}
      <div 
        className="relative w-full flex items-center justify-center overflow-hidden rounded-[2.5rem] bg-black/10 border border-white/5 transition-all duration-300"
        style={{ height: containerHeight }}
      >
        
        {/* POLAR COORDINATE RADAR LINES */}
        <div className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
          <div className="absolute left-1/2 top-0 bottom-0 border-l border-white" />
          <div className="absolute top-1/2 left-0 right-0 border-t border-white" />
          {/* Diagonal axes */}
          <div className="absolute left-1/2 top-1/2 w-[120%] h-[120%] border-t border-white -translate-x-1/2 -translate-y-1/2 rotate-45" />
          <div className="absolute left-1/2 top-1/2 w-[120%] h-[120%] border-t border-white -translate-x-1/2 -translate-y-1/2 -rotate-45" />
          {/* Radial schematic rings */}
          <div className="absolute left-1/2 top-1/2 w-[440px] h-[440px] border border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Ambient background glow */}
        <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5 blur-[100px] pointer-events-none" />

        {/* Scaled-down solar system center coordinates using react-calculated scales */}
        <div 
          className="relative flex items-center justify-center transition-all duration-300 z-10"
          style={{ transform: `scale(${scale})` }}
        >

          {/* Static Orbit Rings */}
          {orbitRadii.map((radius, idx) => (
            <div
              key={idx}
              className={`orbit-ring transition-all duration-700 ${
                hoveredOrbit === idx 
                  ? "scale-102 border-solid shadow-[0_0_20px_rgba(251,146,60,0.15)]" 
                  : "border-dashed"
              }`}
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
                borderColor: hoveredOrbit === idx ? "rgba(251, 146, 60, 0.3)" : "rgba(255, 255, 255, 0.05)"
              }}
            />
          ))}

          {/* THREE.JS SUN CORE */}
          <div className="relative z-40 flex items-center justify-center">
            {/* Ambient Core Glows */}
            <div className="absolute w-32 h-32 rounded-full bg-orange-500/15 blur-[20px] pointer-events-none" />
            <div className="absolute w-40 h-40 rounded-full bg-yellow-500/5 blur-[35px] pointer-events-none" />
            
            {/* Core Sun Body rendering Three.js Canvas */}
            <div className="cursor-target w-28 h-28 rounded-full border border-white/10 bg-black/60 flex flex-col items-center justify-center glow-node relative overflow-visible cursor-pointer hover:scale-105 transition-all duration-500 group">
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <ThreeSun />
              </div>
              
              {/* Core Text overlay in center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 bg-black/10 rounded-full select-none">
                <span className="font-mono text-[9px] text-white/90 uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
                  Core
                </span>
              </div>
              
              {/* Subtle pulsing rings around sun */}
              <div className="absolute -inset-2 rounded-full border border-orange-500/10 animate-pulse pointer-events-none" />
            </div>
          </div>

          {/* ORBITING TECH PLANETS */}
          {techStack.map((tech) => {
            const isHovered = hoveredItem?.name === tech.name;
            const orbitIdx = orbitRadii.indexOf(tech.radius);

            return (
              <div
                key={tech.name}
                className="orbit-item-container absolute left-1/2 top-1/2 w-0 h-0"
              >
                {/* CW Rotation Wrapper */}
                <div
                  className="absolute left-1/2 top-1/2 w-0 h-0 animate-orbit-cw"
                  style={{
                    animationDuration: `${tech.duration}s`,
                  }}
                >
                  {/* Translates and Positions the Planet on Orbit Path */}
                  <div
                    className="absolute pointer-events-auto"
                    style={{
                      transform: `rotate(${tech.angle}deg) translate(${tech.radius}px)`,
                    }}
                  >
                    {/* CCW Counter-Rotation Wrapper to keep card upright */}
                    <div
                      className="animate-orbit-ccw"
                      style={{
                        animationDuration: `${tech.duration}s`,
                      }}
                    >
                      {/* Planet Spherical Body (Upright, Hover-Scales, Glows) */}
                      <div
                        className="cursor-target rounded-full border flex flex-col items-center justify-center shadow-2xl hover:scale-120 transition-all duration-300 cursor-pointer w-14 h-14 relative group"
                        style={{
                          transform: `rotate(${-tech.angle}deg)`,
                          background: `radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.08) 0%, rgba(10, 10, 10, 0.95) 75%)`,
                          borderColor: isHovered ? tech.color : "rgba(255, 255, 255, 0.08)",
                          boxShadow: isHovered ? `0 0 20px ${tech.color}45` : "none"
                        }}
                        onMouseEnter={() => {
                          setHoveredItem(tech);
                          setHoveredOrbit(orbitIdx);
                        }}
                        onMouseLeave={() => {
                          setHoveredItem(null);
                          setHoveredOrbit(null);
                        }}
                      >
                        {/* Saturn Ring for TypeScript */}
                        {tech.name === "TypeScript" && (
                          <div className="absolute inset-0 rounded-full border-t border-b border-blue-400/30 scale-135 rotate-[20deg] pointer-events-none" />
                        )}

                        {/* Orbiting Moon for React */}
                        {tech.name === "React" && (
                          <div className="absolute inset-0 rounded-full border border-white/5 scale-[1.35] animate-spin pointer-events-none" style={{ animationDuration: "4s" }}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400" />
                          </div>
                        )}

                        {/* Orbiting Moon for Node.js */}
                        {tech.name === "Node.js" && (
                          <div className="absolute inset-0 rounded-full border border-white/5 scale-[1.35] animate-spin pointer-events-none" style={{ animationDuration: "5s", animationDirection: "reverse" }}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-500" />
                          </div>
                        )}

                        <tech.icon 
                          className="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110"
                          style={{ 
                            color: tech.color,
                            filter: isHovered ? `drop-shadow(0 0 6px ${tech.color})` : "none"
                          }}
                        />
                        
                        {/* Mini Tech Name Tag */}
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[7px] font-mono text-white/40 group-hover:text-white uppercase tracking-wider font-bold whitespace-nowrap transition-colors duration-300">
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
      </div>

    </section>
  );
}
