import { useState } from "react";
import emailjs from "@emailjs/browser";

// ── EmailJS config (from .env) ───────────────────────────────
const EJS_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const EJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EJS_PUBLIC   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

// Initialise EmailJS once
if (EJS_PUBLIC) {
  emailjs.init(EJS_PUBLIC);
}

type FormState = "idle" | "sending" | "success" | "error";

export const Contact: React.FC = () => {
  const [copied, setCopied]       = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm]           = useState({ name: "", email: "", message: "" });

  // Copy email
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("lakshmipathyr2k6@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Form submit via EmailJS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setFormState("sending");
    try {
      await emailjs.send(
        EJS_SERVICE,
        EJS_TEMPLATE,
        {
          from_name:  form.name.trim(),
          from_email: form.email.trim(),
          message:    form.message.trim(),
          to_name:    "Lakshmipathy",
        },
        EJS_PUBLIC
      );
      setFormState("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setFormState("idle"), 5000);
    } catch (err) {
      console.error("[EmailJS error]", err);
      setFormState("error");
      setTimeout(() => setFormState("idle"), 5000);
    }
  };

  // Shared input class with focus ring & custom cursor target
  const inputCls =
    "cursor-target w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/25 focus:outline-none focus:border-white/30 focus:bg-white/10 focus:ring-1 focus:ring-white/20 transition-all duration-200 resize-none";

  return (
    <section id="contact" className="relative z-20 w-full max-w-[1200px] mx-auto px-4 md:px-8 pt-16 pb-16">
      {/* Section label */}
      <span className="font-share text-[11px] font-semibold tracking-[0.3em] uppercase mb-8 block" style={{ color: "#FA2616" }}>
        05 // GET IN TOUCH
      </span>

      <div className="grid grid-cols-12 gap-4">

        {/* ══════════════════════════════════════
            ROW 1 — Headline + Contact Form
        ══════════════════════════════════════ */}

        {/* CARD 1 — CTA Headline (5 cols desktop) */}
        <div className="glass-card col-span-12 lg:col-span-5 p-8 md:p-10 rounded-[2rem] flex flex-col justify-between min-h-[380px] group relative overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2rem] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 20% 60%, rgba(250,38,22,0.08) 0%, transparent 70%)" }} />

          <div>
            <p className="font-body text-xs text-white/30 uppercase tracking-[0.25em] mb-4 font-semibold">Open to Work</p>
            <h2 className="font-display italic text-4xl md:text-5xl text-white leading-[1.05] font-normal">
              Let's build something{" "}
              <span style={{ color: "#FA2616" }}>exceptional</span>{" "}
              together.
            </h2>
          </div>

          {/* Quick info pills */}
          <div className="space-y-3 mt-6">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-body text-xs text-white/50">Available for full-time & freelance</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white/30 text-sm">location_on</span>
              <span className="font-body text-xs text-white/50">Chennai, India · IST (UTC+5:30)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white/30 text-sm">schedule</span>
              <span className="font-body text-xs text-white/50">Responds ASAP !!</span>
            </div>
          </div>

          {/* Social row */}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/8">
            <a href="https://www.linkedin.com/in/lakshmipathy-r-/-" target="_blank" rel="noopener noreferrer"
              className="cursor-target w-9 h-9 rounded-full border border-white/10 hover:border-[#0A66C2]/60 bg-white/5 hover:bg-[#0A66C2]/10 flex items-center justify-center transition-all duration-300"
              aria-label="LinkedIn">
              <svg className="w-3.5 h-3.5 fill-white/50 hover:fill-[#0A66C2]" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://github.com/Lakshmipathy-r" target="_blank" rel="noopener noreferrer"
              className="cursor-target w-9 h-9 rounded-full border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300"
              aria-label="GitHub">
              <svg className="w-3.5 h-3.5 fill-white/50 hover:fill-white" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="mailto:lakshmipathyr2k6@gmail.com"
              className="cursor-target w-9 h-9 rounded-full border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300"
              aria-label="Email">
              <span className="material-symbols-outlined text-white/50 text-base">mail</span>
            </a>
          </div>
        </div>

        {/* CARD 2 — Contact Form (7 cols desktop) */}
        <div className="glass-card col-span-12 lg:col-span-7 p-8 md:p-10 rounded-[2rem] relative overflow-hidden">
          {/* Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.04] blur-3xl pointer-events-none"
            style={{ background: "#FA2616" }} />

          <p className="font-body text-xs text-white/30 uppercase tracking-[0.25em] mb-6 font-semibold">Send a Message</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-body text-[10px] text-white/30 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-body text-[10px] text-white/30 uppercase tracking-wider">Your Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={inputCls}
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label className="font-body text-[10px] text-white/30 uppercase tracking-wider">Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about your project, idea, or just say hi..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className={`${inputCls} leading-relaxed`}
              />
            </div>

            {/* Submit */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={formState === "sending"}
                className="cursor-target relative rounded-full text-sm font-body px-7 py-3 hover:scale-105 disabled:scale-100 transition-all duration-300 font-medium group/btn overflow-hidden inline-flex items-center gap-2 disabled:opacity-60"
              >
                <span className="absolute inset-0 accent-gradient opacity-0 group-hover/btn:opacity-100 disabled:opacity-0 transition-opacity duration-300 z-0" />
                <span className="absolute inset-[1px] rounded-full bg-surface group-hover/btn:bg-bg transition-colors duration-300 z-10" />
                <span className="relative z-20 text-text-primary flex items-center gap-2">
                  {formState === "sending" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-base">send</span>
                      Send Message
                    </>
                  )}
                </span>
              </button>

              {/* Feedback */}
              {formState === "success" && (
                <span className="flex items-center gap-2 text-green-400 font-body text-sm animate-role-fade-in">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  Sent! I'll be in touch soon.
                </span>
              )}
              {formState === "error" && (
                <span className="flex items-center gap-2 text-red-400 font-body text-sm animate-role-fade-in">
                  <span className="material-symbols-outlined text-base">error</span>
                  Failed to send. Try emailing directly.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* ══════════════════════════════════════
            ROW 2 — Email copy · Status · "Open to" tags
        ══════════════════════════════════════ */}

        {/* CARD 3 — Email copy */}
        <button
          onClick={handleCopyEmail}
          className="cursor-target glass-card col-span-12 sm:col-span-6 lg:col-span-4 p-6 rounded-[2rem] flex flex-col justify-between min-h-[130px] group text-left relative overflow-hidden hover:border-white/20 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <span className="material-symbols-outlined text-white/30 group-hover:text-white transition-colors text-xl">
              {copied ? "check_circle" : "content_copy"}
            </span>
            <span className={`font-mono text-[9px] uppercase tracking-wider font-semibold transition-colors duration-300 ${copied ? "text-green-400" : "text-white/20 group-hover:text-white/40"}`}>
              {copied ? "Copied!" : "Click to copy"}
            </span>
          </div>
          <div>
            <p className="font-body text-[10px] text-white/30 uppercase tracking-wider mb-1">Email</p>
            <p className="font-mono text-xs text-white/70 group-hover:text-white transition-colors duration-300 break-all">
              lakshmipathyr2k6@gmail.com
            </p>
          </div>
        </button>

        {/* CARD 4 — Availability */}
        <div className="glass-card col-span-6 sm:col-span-3 lg:col-span-2 p-6 rounded-[2rem] flex flex-col justify-between min-h-[130px]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="font-mono text-[9px] text-green-400 uppercase tracking-wider font-semibold">Live</span>
          </div>
          <div>
            <p className="font-body text-[10px] text-white/30 uppercase tracking-wider mb-1">Status</p>
            <p className="font-body text-xs text-white/60 leading-relaxed">Available for new work</p>
          </div>
        </div>

        {/* CARD 5 — Open to tags */}
        <div className="glass-card col-span-6 sm:col-span-3 lg:col-span-6 p-6 rounded-[2rem] flex flex-col justify-center gap-3 min-h-[130px]">
          <p className="font-body text-[10px] text-white/30 uppercase tracking-[0.25em] font-semibold">Open to</p>
          <div className="flex flex-wrap gap-2">
            {["Full-Stack Dev", "Freelance", "Open Source", "Internships"].map((tag) => (
              <span key={tag}
                className="px-3 py-1 rounded-full border border-white/8 bg-white/4 font-body text-[10px] text-white/50 hover:text-white hover:border-white/20 transition-all duration-200">
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

