import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("lakshmipathyr2k6@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // HLS Video initialization (Flipped vertically via scale-y-[-1])
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Footer video autoPlay blocked:", err));
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoUrl;
      video.addEventListener("canplay", () => {
        video.play().catch((err) => console.log("Footer video autoPlay blocked:", err));
      });
    }
  }, []);

  // GSAP Marquee scroll
  useGSAP(
    () => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 35,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: containerRef }
  );

  const marqueeText = "BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • ";

  return (
      
    <footer
      id="footer"
      ref={containerRef}
      className="relative bg-transparent pt-20 pb-8 overflow-hidden min-h-[75vh] flex flex-col justify-between border-t border-stroke/40"
    >
      {/* Background Video (Flipped vertically scale-y-[-1]) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-105 scale-y-[-1] opacity-40"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/65 z-10" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent z-20" />
      </div>

      {/* GSAP Marquee (Z-20) */}
      <div className="relative w-full z-20 overflow-hidden flex pt-8 pointer-events-none select-none">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap text-6xl md:text-8xl lg:text-9xl font-display italic uppercase tracking-[0.1em] text-text-primary/10 gap-4"
        >
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* CTA & Email Block (Z-20) */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 my-auto pt-10 pb-16">
        <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold font-body block mb-3 select-none">
          Get in Touch
        </span>
        <h2 className="text-4xl md:text-6xl font-body font-light text-text-primary tracking-tight mb-8 max-w-2xl select-none leading-tight">
          Let's create something <span className="font-display italic text-text-primary/95 text-5xl md:text-7xl">exceptional</span> together.
        </h2>

        {/* Email CTA Button with gradient hover ring */}
        <a
          href="mailto:lakshmipathyr2k6@gmail.com"
          onClick={handleCopyEmail}
          className="relative rounded-full text-sm sm:text-base font-body px-8 py-4 sm:px-10 sm:py-5 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer overflow-hidden inline-flex items-center gap-3 shadow-xl"
        >
          <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
          <span className="absolute inset-[1px] rounded-full bg-surface group-hover:bg-bg transition-colors duration-300 z-10" />
          <span className="relative z-20 text-text-primary flex items-center gap-2">
            {copied ? "Email Address Copied!" : "lakshmipathyr2k6@gmail.com"}
            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
              {copied ? "✓" : "↗"}
            </span>
          </span>
        </a>

        {/* Social Buttons Deck */}
        <div className="flex items-center gap-4 mt-8">
          {[
            { 
              name: "LinkedIn", 
              url: "https://www.linkedin.com/in/lakshmipathy-r-/-",
              icon: (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              )
            },
            { 
              name: "GitHub", 
              url: "https://github.com/Lakshmipathy-r",
              icon: (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              )
            }
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target w-11 h-11 rounded-full border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white text-text-primary hover:text-bg flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95 group/soc"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Footer Bar (Z-20) */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-stroke/40">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: Copyright */}
          <div className="text-[11px] text-muted/60 font-body select-none">
            &copy; 2026 Lakshmipathy. All rights reserved.
          </div>

          {/* Center: Pulsing availability status */}
          <div className="flex items-center gap-2.5 text-xs text-muted/80 font-body select-none">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span>Available for projects</span>
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-6 text-xs font-body font-medium text-muted hover:text-text-primary">
            {[
              { name: "LinkedIn", url: "https://www.linkedin.com/in/lakshmipathy-r-/-" },
              { name: "GitHub", url: "https://github.com/Lakshmipathy-r" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors hover:underline underline-offset-4"
              >
                {social.name}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};
