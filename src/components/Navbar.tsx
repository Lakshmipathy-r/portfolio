import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isOpen, setIsOpen]         = useState(false);
  const [isMobile, setIsMobile]     = useState(false);

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      setIsScrolling(true);

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 400); // Navbar reappears 400ms after scroll stops
    };

    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      clearTimeout(scrollTimeout);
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

  const handleLinkSelect = (id: string) => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    
    if (isMobile) {
      setIsOpen(false);
      setTimeout(() => {
        onNavClick(id);
      }, 300);
    } else {
      onNavClick(id);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-center md:translate-x-30 pt-4 md:pt-6 px-4 pointer-events-none transition-all duration-300 ${
      isScrolling && !isOpen ? "opacity-0 -translate-y-8 pointer-events-none" : "opacity-100 translate-y-0"
    }`}>
      {/* Expanding glass card container */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 140, damping: 22 }}
        className={`pointer-events-auto flex flex-col border border-white/10 bg-black/70 backdrop-blur-2xl shadow-2xl shadow-black/60 transition-all duration-300 ${
          isScrolled ? "border-white/20 bg-black/85" : ""
        } ${
          isMobile
            ? isOpen
              ? "w-[280px] rounded-[2rem] p-4 gap-3"
              : "w-[175px] rounded-full p-2.5 gap-0"
            : "flex-row items-center rounded-full p-2 gap-0 w-auto"
        }`}
      >
        {/* TOP ROW: Logo & Controls */}
        <div className="flex items-center justify-between w-full">
          {/* Left: Logo */}
          <button
            onClick={() => handleLinkSelect("hero")}
            className="relative w-9 h-9 rounded-full flex items-center justify-center p-[2px] group overflow-hidden cursor-pointer shrink-0"
          >
            <div className="absolute inset-0 accent-gradient transition-all duration-500 group-hover:rotate-180" />
            <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-[13px] font-semibold text-text-primary tracking-tight">
                LR
              </span>
            </div>
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-2 shrink-0" />

          {/* DESKTOP NAV LINKS */}
          {!isMobile && (
            <>
              <div className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkSelect(link.id)}
                      className={`cursor-target text-xs sm:text-sm font-body font-medium rounded-full px-3.5 py-2 transition-all duration-250 cursor-pointer ${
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
                onClick={() => handleLinkSelect("contact")}
                className="cursor-target relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-body font-medium py-2 px-4 text-text-primary cursor-pointer group"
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
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex flex-col justify-center items-center gap-1 focus:outline-none hover:bg-white/20 active:scale-95 transition-all cursor-pointer select-none"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-4 h-[1.5px] bg-white rounded-full block origin-center pointer-events-none"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="w-4 h-[1.5px] bg-white rounded-full block pointer-events-none"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-4 h-[1.5px] bg-white rounded-full block origin-center pointer-events-none"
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
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="flex flex-col gap-1.5 w-full border-t border-white/10 pt-3"
            >
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => handleLinkSelect(link.id)}
                    className={`text-sm font-body font-medium rounded-xl py-2.5 px-4 w-full text-left transition-all cursor-pointer select-none ${
                      isActive
                        ? "text-text-primary bg-white/15 font-semibold"
                        : "text-white/70 hover:text-white hover:bg-white/10 active:bg-white/20"
                    }`}
                  >
                    {link.name}
                  </motion.button>
                );
              })}

              <div className="w-full h-px bg-white/10 my-1" />

              {/* Mobile Say Hi */}
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.03 }}
                onClick={() => handleLinkSelect("contact")}
                className="w-full relative inline-flex items-center justify-between rounded-xl text-sm font-body font-semibold py-2.5 px-4 text-text-primary group bg-white/10 border border-white/15 hover:bg-white/20 active:scale-98 transition-all cursor-pointer select-none"
              >
                <span>Say hi</span>
                <span>↗</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
};
