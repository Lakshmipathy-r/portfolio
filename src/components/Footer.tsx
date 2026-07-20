import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const Footer: React.FC = () => {
  const videoRef     = useRef<HTMLVideoElement>(null);
  const marqueeRef   = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // HLS video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const videoUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
    if (Hls.isSupported()) {
      const hls = new Hls({ maxMaxBufferLength: 10, enableWorker: true, lowLatencyMode: true });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Footer video autoPlay blocked:", err));
      });
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoUrl;
      video.addEventListener("canplay", () => {
        video.play().catch((err) => console.log("Footer video autoPlay blocked:", err));
      });
    }
  }, []);

  // GSAP Marquee
  useGSAP(
    () => {
      gsap.to(marqueeRef.current, { xPercent: -50, duration: 35, ease: "none", repeat: -1 });
    },
    { scope: containerRef }
  );

  const marqueeText = "BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • ";

  return (
    <footer
      id="footer"
      ref={containerRef}
      className="relative bg-transparent pt-12 pb-8 overflow-hidden flex flex-col justify-between border-t border-stroke/40"
    >
      {/* ── Background Video ── */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          muted loop playsInline autoPlay
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-105 scale-y-[-1] opacity-30"
        />
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent z-20" />
      </div>

      {/* ── GSAP Marquee ── */}
      <div className="relative w-full z-20 overflow-hidden flex pt-4 pb-8 pointer-events-none select-none">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap text-6xl md:text-8xl lg:text-9xl font-display italic uppercase tracking-[0.1em] text-text-primary/10 gap-4"
        >
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* ── Footer Bar ── */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-stroke/40">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[11px] text-muted/60 font-body select-none">
            &copy; 2026 Lakshmipathy. All rights reserved.
          </div>
          <div className="text-[11px] text-muted/40 font-body select-none font-mono">
            Built with React · TypeScript · Vite
          </div>
          <div className="flex items-center gap-6 text-xs font-body font-medium text-muted">
            {[
              { name: "LinkedIn", url: "https://www.linkedin.com/in/lakshmipathy-r-/-" },
              { name: "GitHub",   url: "https://github.com/Lakshmipathy-r" },
            ].map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors hover:underline underline-offset-4">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
