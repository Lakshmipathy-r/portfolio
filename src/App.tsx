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
      const scrollPosition = window.scrollY + window.innerHeight / 3; // Focus point at 1/3 viewport height

      const sectionElements = [
        { id: "hero", el: document.getElementById("hero") },
        { id: "identity", el: document.getElementById("identity") },
        { id: "journey", el: document.getElementById("journey") },
        { id: "projects", el: document.getElementById("projects") },
        { id: "tech-dna", el: document.getElementById("tech-dna") },
        { id: "traits", el: document.getElementById("traits") },
        { id: "footer", el: document.getElementById("footer") },
      ];

      // Find the section closest to the focus point
      let currentSection = "hero";
      for (const section of sectionElements) {
        if (section.el) {
          const top = section.el.offsetTop;
          const height = section.el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section.id;
            break;
          }
        }
      }

      // Force footer active if scrolled to the absolute bottom of the document
      const totalHeight = document.documentElement.scrollHeight;
      const scrollBottom = window.innerHeight + window.scrollY;
      if (scrollBottom >= totalHeight - 50) {
        currentSection = "footer";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once initially

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isLoading]);

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      // Fallback update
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
