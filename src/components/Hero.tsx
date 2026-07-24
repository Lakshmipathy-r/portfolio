import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface HeroProps {
  onSeeWorkClick: () => void;
  onContactClick: () => void;
}

const roles = [
  "Explorer",
  "Stargazer",
  "Creator",
  "Visionary",
  "Trailblazer"
];

export const Hero: React.FC<HeroProps> = ({ onSeeWorkClick, onContactClick }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Role cycling effect (every 2s)
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // HLS Video initialization
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Explicitly configure attributes programmatically to guarantee autoplay on refresh
    video.muted = true;
    video.playsInline = true;

    const videoUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
    let hls: Hls | null = null;
    let handleCanPlay: (() => void) | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("HLS video autoPlay blocked:", err));
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Safari support
      video.src = videoUrl;
      handleCanPlay = () => {
        video.play().catch((err) => console.log("Native video autoPlay blocked:", err));
      };
      video.addEventListener("canplay", handleCanPlay);
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
      if (video && handleCanPlay) {
        video.removeEventListener("canplay", handleCanPlay);
      }
    };
  }, []);

  // GSAP Entrance animation
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".name-reveal", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.1,
      });

      tl.to(
        ".blur-in",
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 1,
          stagger: 0.1,
        },
        "-=0.9" // Overlap with previous animation
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-transparent"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 md:top-[60%] left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-115 md:scale-130 opacity-90"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <span
          className="blur-in block text-xs text-muted uppercase tracking-[0.35em] mb-6 font-semibold select-none"
          style={{ opacity: 0, filter: "blur(10px)", transform: "translateY(20px)" }}
        >
          Model'26
        </span>

        {/* Name Reveal */}
        <h1
          className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-8 select-none"
          style={{ opacity: 0, transform: "translateY(50px)" }}
        >
          Lakshmipathy R
        </h1>

        {/* Role line */}
        <div
          className="blur-in text-lg md:text-2xl font-body font-light text-muted tracking-wide mb-6 select-none"
          style={{ opacity: 0, filter: "blur(10px)", transform: "translateY(20px)" }}
        >
          A{" "}
          <span
            key={roleIndex}
            className="font-display italic animate-role-fade-in inline-block min-w-[100px] text-left md:text-center px-1"
            style={{ color: '#FA2616' }}
          >
            {roles[roleIndex]}
          </span>{" "}
          lives in Chennai.
        </div>

        {/* Description */}
        <p
          className="blur-in text-sm md:text-base text-muted/80 max-w-md mb-10 leading-relaxed font-body"
          style={{ opacity: 0, filter: "blur(10px)", transform: "translateY(20px)" }}
        >
          Somewhere between the stars and the source, innovation begins with exploring the limitless possibilities.
        </p>

        {/* CTA Buttons */}
        <div
          className="blur-in flex flex-col sm:flex-row gap-4 items-center justify-center"
          style={{ opacity: 0, filter: "blur(10px)", transform: "translateY(20px)" }}
        >
          {/* See Works */}
          <button
            onClick={onSeeWorkClick}
            className="relative rounded-full text-sm font-body px-7 py-3.5 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer overflow-hidden w-44 sm:w-auto"
          >
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
            <span className="absolute inset-[1px] rounded-full bg-text-primary group-hover:bg-bg transition-colors duration-300 z-10" />
            <span className="relative z-20 text-bg group-hover:text-text-primary transition-colors duration-300">
              See Works
            </span>
          </button>

          {/* Reach out */}
          <button
            onClick={onContactClick}
            className="relative rounded-full text-sm font-body px-7 py-3.5 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer overflow-hidden w-44 sm:w-auto"
          >
            <span className="absolute inset-0 bg-stroke group-hover:accent-gradient transition-all duration-300 z-0" />
            <span className="absolute inset-[2px] rounded-full bg-bg z-10" />
            <span className="relative z-20 text-text-primary transition-colors duration-300">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 select-none">
        <span className="text-[10px] text-muted/60 uppercase tracking-[0.2em] font-body">Scroll</span>
        <div className="relative w-[1px] h-10 bg-stroke overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
