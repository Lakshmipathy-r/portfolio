export function CosmicBento() {
  return (
    <section id="identity" className="mb-20 px-4 md:px-8 max-w-[1200px] mx-auto pt-16">
      <h2 className="font-body text-[12px] font-semibold mb-10 tracking-[0.3em] uppercase" style={{ color: '#FA2616' }}>
        01 // IDENTITY
      </h2>
      
      <div className="grid grid-cols-12 gap-6">
        
        {/* CARD 1: WHO I AM (8 columns wide on desktop) */}
        <div className="glass-card col-span-12 md:col-span-8 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex flex-col justify-between group">
          <div>
            <h3 className="font-display italic text-3xl md:text-4xl mb-6 text-white font-normal flex items-center gap-2.5">
              <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">
                fingerprint
              </span>
              Who am I ?
            </h3>
            <p className="font-body text-base md:text-lg text-white/60 leading-relaxed max-w-2xl font-light">
              I'm a Software Developer passionate about creating intuitive and impactful digital experiences. I enjoy turning complex ideas into clean, efficient, and user-friendly applications while continuously expanding my knowledge of modern technologies.
            </p>
          </div>
          
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-3">
              <span className="px-4.5 py-1.5 bg-white/5 border border-white/5 rounded-full text-white/70 font-mono text-[10px] tracking-wider uppercase">
                Developer
              </span>
              <span className="px-4.5 py-1.5 bg-white/5 border border-white/5 rounded-full text-white/70 font-mono text-[10px] tracking-wider uppercase">
                AI Enthusiast
              </span>
              <span className="px-4.5 py-1.5 bg-white/5 border border-white/5 rounded-full text-white/70 font-mono text-[10px] tracking-wider uppercase">
                Problem Solver
              </span>
            </div>

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white text-text-primary hover:text-bg border border-white/10 hover:border-white transition-all duration-300 font-sans text-xs font-semibold cursor-pointer shadow-lg shadow-black/20 self-start sm:self-auto group/btn"
            >
              <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover/btn:translate-y-0.5">
                visibility
              </span>
              View Resume
            </a>
          </div>
        </div>

        {/* CARD 2: QUICK FACTS (4 columns wide on desktop) */}
        <div className="glass-card col-span-12 md:col-span-4 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex flex-col justify-between group">
          <div>
            <h3 className="font-display italic text-3xl md:text-4xl mb-6 text-white font-normal flex items-center gap-2.5">
              <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">
                info
              </span>
              Quick Facts
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white glow-node" />
                <span className="font-body text-xs md:text-sm text-white/70 font-light">Passionate about Dev</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                <span className="font-body text-xs md:text-sm text-white/70 font-light">Open to Opportunities</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="font-body text-xs md:text-sm text-white/70 font-light">Loves Problem Solving</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="font-body text-xs md:text-sm text-white/70 font-light">Lifelong Learner</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                <span className="font-body text-xs md:text-sm text-rose-300 font-medium">Powered by RoseMilk 🥛</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <span className="font-body text-xs md:text-sm text-white/70 font-light">Always Building Something</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CARD 3: WHAT DRIVES ME (4 columns wide on desktop) */}
        <div className="glass-card col-span-12 md:col-span-4 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] group">
          <h3 className="font-display italic text-3xl md:text-4xl mb-6 text-white font-normal flex items-center gap-2.5">
            <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">
              bolt
            </span>
            What Drives Me
          </h3>
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sm text-[#00dfd8] mt-0.5 select-none">
                arrow_forward
              </span>
              <span className="font-body text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Solving real-world problems through technology
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sm text-[#00dfd8] mt-0.5 select-none">
                arrow_forward
              </span>
              <span className="font-body text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Writing clean, maintainable code
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sm text-[#00dfd8] mt-0.5 select-none">
                arrow_forward
              </span>
              <span className="font-body text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Building products that people enjoy using
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sm text-[#00dfd8] mt-0.5 select-none">
                arrow_forward
              </span>
              <span className="font-body text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Learning something new every day
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sm text-[#00dfd8] mt-0.5 select-none">
                arrow_forward
              </span>
              <span className="font-body text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Collaborating with talented teams
              </span>
            </li>
          </ul>
        </div>

        {/* CARD 4: CURRENT FOCUS (4 columns wide on desktop) */}
        <div className="glass-card col-span-12 md:col-span-4 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] group">
          <h3 className="font-display italic text-3xl md:text-4xl mb-6 text-white font-normal flex items-center gap-2.5">
            <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">
              center_focus_weak
            </span>
            Exploring
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">Full-Stack Dev</span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Active</span>
            </li>
            <li className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">TypeScript Ecosystem</span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Daily</span>
            </li>
            <li className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">Backend Architecture</span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Core</span>
            </li>
            <li className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">AI-assisted Dev</span>
              <span className="font-mono text-[9px] text-[#00dfd8] uppercase tracking-wider font-semibold animate-pulse">Hot</span>
            </li>
            <li className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">Cloud & Deployment</span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Pipelines</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-body text-xs md:text-sm text-white/70 font-light">Perf Optimization</span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Low Latency</span>
            </li>
          </ul>
        </div>

        {/* CARD 5: BEYOND CODING (4 columns wide on desktop) */}
        <div className="glass-card col-span-12 md:col-span-4 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex flex-col justify-between group">
          <div>
            <h3 className="font-display italic text-3xl md:text-4xl mb-4 text-white font-normal flex items-center gap-2.5">
              <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">
                sports_esports
              </span>
              Beyond Coding
            </h3>
            <p className="font-body text-xs md:text-sm text-white/45 mb-4 leading-relaxed font-light">
              When I'm away from the keyboard, I enjoy:
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                New Tech
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                Music
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                Sightseeing
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                Movies & Series
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                UI/UX Inspiration
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white/80 font-body font-light text-xs transition-colors">
                Strategy Games
              </span>
            </div>
          </div>

          <div className="flex gap-4 mt-6 pt-4 border-t border-white/5 justify-center md:justify-start">
            <span className="material-symbols-outlined text-white/20 hover:text-white transition-colors cursor-default text-lg select-none">
              headphones
            </span>
            <span className="material-symbols-outlined text-white/20 hover:text-white transition-colors cursor-default text-lg select-none">
              menu_book
            </span>
            <span className="material-symbols-outlined text-white/20 hover:text-white transition-colors cursor-default text-lg select-none">
              auto_awesome
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
