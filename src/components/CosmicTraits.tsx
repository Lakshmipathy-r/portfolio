import { useRef } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Calculate rotation angles based on mouse offset from center
    const rotateX = (y - centerY) / 25;
    const rotateY = (centerX - x) / 25;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card p-12 rounded-[2.5rem] text-center group transition-all duration-300 ease-out ${className || ""}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

export function CosmicTraits() {
  return (
    <section id="traits" className="mb-20 px-4 md:px-8 max-w-[1200px] mx-auto py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Trait 1: Strategic */}
        <TiltCard>
          <div className="w-16 h-16 mx-auto mb-8 flex items-center justify-center bg-white/5 border border-white/10 rounded-full group-hover:bg-white/10 transition-all duration-500">
            <span className="material-symbols-outlined text-white text-3xl font-light select-none">insights</span>
          </div>
          <h3 className="font-serif text-2xl mb-4 text-white font-semibold">Strategic</h3>
          <p className="text-white/40 font-sans text-sm leading-relaxed">
            Planning three steps ahead in every architectural decision.
          </p>
        </TiltCard>

        {/* Trait 2: Minimalist */}
        <TiltCard>
          <div className="w-16 h-16 mx-auto mb-8 flex items-center justify-center bg-white/5 border border-white/10 rounded-full group-hover:bg-white/10 transition-all duration-500">
            <span className="material-symbols-outlined text-white text-3xl font-light select-none">auto_awesome</span>
          </div>
          <h3 className="font-serif text-2xl mb-4 text-white font-semibold">Minimalist</h3>
          <p className="text-white/40 font-sans text-sm leading-relaxed">
            Believing that the best code is no code at all.
          </p>
        </TiltCard>

        {/* Trait 3: Integrative */}
        <TiltCard>
          <div className="w-16 h-16 mx-auto mb-8 flex items-center justify-center bg-white/5 border border-white/10 rounded-full group-hover:bg-white/10 transition-all duration-500">
            <span className="material-symbols-outlined text-white text-3xl font-light select-none">hub</span>
          </div>
          <h3 className="font-serif text-2xl mb-4 text-white font-semibold">Integrative</h3>
          <p className="text-white/40 font-sans text-sm leading-relaxed">
            Seamlessly blending diverse technologies into a unified whole.
          </p>
        </TiltCard>

      </div>
    </section>
  );
}
