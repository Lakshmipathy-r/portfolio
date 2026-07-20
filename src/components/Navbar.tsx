import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false); // Auto close menu if transitioning to desktop
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "About", id: "identity" },
    { name: "Journey", id: "journey" },
    { name: "Projects", id: "projects" },
    { name: "Stack", id: "tech-dna" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center md:pl-24 lg:pl-48 pt-4 md:pt-6 px-4 pointer-events-none">
      {/* Dynamic expanding glass card container */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className={`pointer-events-auto flex flex-col border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl shadow-black/40 transition-colors duration-300 ${
          isScrolled ? "border-white/20 bg-black/60" : ""
        } ${
          isMobile 
            ? isOpen 
              ? "w-[280px] rounded-[2rem] p-4 gap-4" 
              : "w-[170px] rounded-full p-2 gap-0"
            : "flex-row items-center rounded-full p-2 gap-0 w-auto"
        }`}
      >
        {/* TOP ROW: Logo & Hamburger / Main Controls */}
        <div className="flex items-center justify-between w-full">
          {/* Left: Logo */}
          <motion.button
            onClick={() => {
              onNavClick("hero");
              setIsOpen(false);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-9 h-9 rounded-full flex items-center justify-center p-[2px] group overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 accent-gradient transition-all duration-500 group-hover:rotate-180" />
            <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-[13px] font-semibold text-text-primary tracking-tight">
                LR
              </span>
            </div>
          </motion.button>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-2" />

          {/* DESKTOP NAV LINKS */}
          {!isMobile && (
            <>
              <div className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => onNavClick(link.id)}
                      className={`text-xs sm:text-sm font-body font-medium rounded-full px-3.5 py-2 transition-all duration-250 cursor-pointer ${
                        isActive
                          ? "text-text-primary bg-white/10"
                          : "text-muted hover:text-text-primary hover:bg-white/5"
                      }`}
                    >
                      {link.name}
                    </button>
                  );
                })}
              </div>
              
              {/* Divider */}
              <div className="w-px h-5 bg-white/10 mx-2" />

              {/* Desktop Say Hi */}
              <button
                onClick={() => onNavClick("contact")}
                className="relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-body font-medium py-2 px-4 text-text-primary cursor-pointer group"
              >
                <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-[2px] z-[-1]" />
                <span className="absolute inset-0 rounded-full bg-white/5 group-hover:bg-white/10 border border-white/10 z-[-1] transition-all duration-300" />
                <span className="flex items-center gap-1 relative z-10">
                  Say hi <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </span>
              </button>
            </>
          )}

          {/* MOBILE TOGGLE BUTTON */}
          {isMobile && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex flex-col justify-center items-center gap-1.5 focus:outline-none cursor-pointer hover:bg-white/10 active:scale-95 transition-all"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="w-4 h-[1.5px] bg-white rounded-full block"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="w-4 h-[1.5px] bg-white rounded-full block"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="w-4 h-[1.5px] bg-white rounded-full block"
              />
            </button>
          )}
        </div>

        {/* MOBILE STACKED DETAILS PANEL */}
        <AnimatePresence>
          {isMobile && isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col gap-2 w-full overflow-hidden border-t border-white/5 pt-3"
            >
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => {
                      onNavClick(link.id);
                      setIsOpen(false);
                    }}
                    className={`text-sm font-body font-medium rounded-full py-2.5 w-full text-center transition-all cursor-pointer ${
                      isActive
                        ? "text-text-primary bg-white/10"
                        : "text-muted hover:text-text-primary hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </motion.button>
                );
              })}

              <div className="w-full h-px bg-white/5 my-2" />

              {/* Mobile Say Hi */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.04 }}
                onClick={() => {
                  onNavClick("contact");
                  setIsOpen(false);
                }}
                className="w-full relative inline-flex items-center justify-center rounded-full text-sm font-body font-semibold py-2.5 text-text-primary cursor-pointer group bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all"
              >
                <span className="flex items-center gap-1">
                  Say hi ↗
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
};
