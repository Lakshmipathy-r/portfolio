import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface NodeProps {
  isActive?: boolean;
}

function TimelineNode({ isActive }: NodeProps) {
  return (
    <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 flex items-center justify-center z-20">
      {/* Ripple Rings */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0.5 }}
        whileInView={{ scale: [1, 2.5], opacity: [0.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-full h-full rounded-full border border-[#00dfd8]/80 pointer-events-none"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0.3 }}
        whileInView={{ scale: [1, 3.5], opacity: [0.3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
        className="absolute w-full h-full rounded-full border border-[#0070f3]/60 pointer-events-none"
      />
      
      {/* Core Dot */}
      <div
        className={`w-3 h-3 rounded-full bg-white border border-[#00dfd8] ${
          isActive ? "pulsate shadow-[0_0_10px_#00dfd8]" : "glow-node"
        }`}
      />
    </div>
  );
}

export function CosmicJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position of the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Smooth scroll springs
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001,
  });

  const yProgressSpring = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
  });

  // Map progress to translate top position of the laser scan head (from top-2 to bottom-2 margins)
  const dotTop = useTransform(yProgressSpring, [0, 1], ["8px", "calc(100% - 8px)"]);

  return (
    <section id="journey" className="mb-20 px-4 md:px-8 max-w-[1200px] mx-auto py-16">
      <h2 className="font-share text-[12px] font-semibold mb-20 tracking-[0.3em] text-center uppercase" style={{ color: '#FA2616' }}>
        02 // THE JOURNEY
      </h2>
      
      <div ref={containerRef} className="relative max-w-2xl mx-auto py-4">
        
        {/* Static Base Line */}
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-white/10 -translate-x-1/2 pointer-events-none" />

        {/* Animated Data Stream Line */}
        <motion.div
          style={{ scaleY }}
          className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#0070f3] via-[#00dfd8] to-[#7928ca] origin-top -translate-x-1/2 z-10 pointer-events-none shadow-[0_0_8px_#00dfd8]"
        />

        {/* Laser Scan Head Tracker */}
        <motion.div
          style={{ top: dotTop }}
          className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white z-30 shadow-[0_0_15px_#00dfd8] border-2 border-[#00dfd8] flex items-center justify-center pointer-events-none"
        >
          {/* Internal core scan flare */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#00dfd8] animate-ping" />
        </motion.div>

        <div className="space-y-28 relative">
          
          {/* Milestone 1: 2023 (BCA Journey) */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left md:text-right pl-10 md:pl-0 md:pr-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>2023</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">BCA Journey</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Began my BCA journey at Guru Nanak College.
              </p>
            </motion.div>
            
            <TimelineNode />
            <div className="hidden md:block w-5/12"></div>
          </div>

          {/* Milestone 2: Learning & Building */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <div className="hidden md:block w-5/12"></div>
            <TimelineNode />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left pl-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>Learning & Building</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">Web Exploration</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Explored web development through projects and continuous practice.
              </p>
            </motion.div>
          </div>

          {/* Milestone 3: 2025 (Internship) */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left md:text-right pl-10 md:pl-0 md:pr-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>2025</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">MERN Internship</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Completed a MERN Stack Internship at Codec Technologies.
              </p>
            </motion.div>
            
            <TimelineNode />
            <div className="hidden md:block w-5/12"></div>
          </div>

          {/* Milestone 4: Freelance */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <div className="hidden md:block w-5/12"></div>
            <TimelineNode />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left pl-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>Freelance</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">Live Site Launch</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Delivered a live website for a Rotaract Club cultural event.
              </p>
            </motion.div>
          </div>

          {/* Milestone 5: 2026 (MergeX LLP) */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left md:text-right pl-10 md:pl-0 md:pr-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>2026</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">MergeX LLP</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Joined MergeX LLP as a Software Development Intern.
              </p>
            </motion.div>
            
            <TimelineNode />
            <div className="hidden md:block w-5/12"></div>
          </div>

          {/* Milestone 6: Achievement */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <div className="hidden md:block w-5/12"></div>
            <TimelineNode />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left pl-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>Achievement</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">Gold Medalist</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Awarded a Gold Medal for maintaining a 9.11 CGPA.
              </p>
            </motion.div>
          </div>

          {/* Milestone 7: Future */}
          <div className="relative flex flex-col md:flex-row md:items-center justify-between group">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-5/12 text-left md:text-right pl-10 md:pl-0 md:pr-10"
            >
              <span className="font-share text-xs uppercase tracking-widest font-semibold" style={{ color: '#FA2616' }}>Future</span>
              <h4 className="font-space text-2xl mt-1 text-white font-medium tracking-tight">Building Software</h4>
              <p className="text-white/50 font-body text-sm mt-2 leading-relaxed">
                Building impactful software while continuously learning and growing.
              </p>
            </motion.div>
            
            <TimelineNode isActive={true} />
            <div className="hidden md:block w-5/12"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
