import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CosmicBento } from "./components/CosmicBento";
import { CosmicJourney } from "./components/CosmicJourney";
import { CosmicPhilosophy } from "./components/CosmicPhilosophy";
import { CosmicProjects } from "./components/CosmicProjects";
import { CosmicTechDNA } from "./components/CosmicTechDNA";
import { CosmicTraits } from "./components/CosmicTraits";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ParticlesBackground } from "./components/ParticlesBackground";
import TargetCursor from "./components/TargetCursor";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  // Track active section for Floating Navbar (Scroll Spy)
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const navSections = [
        { id: "hero", el: document.getElementById("hero") },
        { id: "identity", el: document.getElementById("identity") },
        { id: "journey", el: document.getElementById("journey") },
        { id: "projects", el: document.getElementById("projects") },
        { id: "tech-dna", el: document.getElementById("tech-dna") },
        { id: "contact", el: document.getElementById("contact") },
      ];

      // Calculate section visibility based on viewport overlap
      const viewportHeight = window.innerHeight;
      let maxVisibleSection = "hero";
      let maxVisibleHeight = 0;

      navSections.forEach(({ id, el }) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          const visibleTop = Math.max(0, rect.top);
          const visibleBottom = Math.min(viewportHeight, rect.bottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);

          if (visibleHeight > maxVisibleHeight) {
            maxVisibleHeight = visibleHeight;
            maxVisibleSection = id;
          }
        }
      });

      // Special check for top of page (hero) and bottom of page (contact)
      if (window.scrollY < 100) {
        maxVisibleSection = "hero";
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 150) {
        maxVisibleSection = "contact";
      }

      setActiveSection(maxVisibleSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isLoading]);

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const yOffset = -80; // Offset for floating navbar header height
      const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="bg-bg min-h-screen text-text-primary overflow-x-hidden selection:bg-text-primary/20 selection:text-text-primary relative"
        style={{ pointerEvents: isLoading ? "none" : "auto" }}
      >
        {/* Particles Background */}
        <ParticlesBackground />

        {/* Custom target cursor */}
        {!isLoading && (
          <TargetCursor 
            targetSelector="a, button, .cursor-target, [role='button']"
            spinDuration={2}
            hideDefaultCursor={true}
            parallaxOn={true}
            cursorColor="#ffffff"
            cursorColorOnTarget="#00dfd8"
          />
        )}

        {/* Content Container (relative z-10) */}
        <div className="relative z-10">
          {/* Header/Navbar */}
          <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

          {/* Main Sections */}
          <main>
            <Hero
              onSeeWorkClick={() => handleNavClick("projects")}
              onContactClick={() => handleNavClick("contact")}
            />
            <CosmicBento />
            <CosmicJourney />
            <CosmicPhilosophy />
            <CosmicProjects />
            <CosmicTechDNA />
            <CosmicTraits />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </motion.div>
    </>
  );
}

export default App;
