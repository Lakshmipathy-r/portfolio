# Cyber-Futuristic Developer Portfolio

A cinematic, interactive, and high-performance developer portfolio built with a modular Bento Grid layout, a custom WebGL Tech Solar System, and GPU-accelerated micro-interactions.

---

## 🌌 Core Features

### 1. 🪐 3D WebGL Tech Universe
The core stack is rendered as a stylized polar coordinate solar system observation map:
* **Sol Core (The Sun)**: Rendered in real-time using **Three.js** with custom vertex and fragment shaders. Simulates organic Perlin noise plasma flow, a pulsing corona glow, and a custom buffer-geometry particle system for solar winds. Includes interactive mouse-parallax rotation that tilts the star view based on cursor coordinates.
* **Spherical Planar Orbs**: Tech items are rendered as 3D spherical nodes utilizing radial gradient backgrounds, brand-color atmospheric glows (`box-shadow`), and Saturn-like rings (**TypeScript**) or animated orbiting moons (**React** and **Node.js**).
* **Responsive Radar Grid**: Features horizontal, vertical, and diagonal polar schematic lines and concentric orbit rings that solidify and illuminate on planet hover.

### 2. 🎛️ Target Tracking Cursor
* An advanced custom cursor built with **GSAP** that tracks the mouse and locks brackets around interactable links, buttons, and target nodes (`a, button, .cursor-target`).
* Brackets rotate, snap to boundaries, and transition colors (white to cyan) when target focus is acquired.

### 3. 🗺️ Split Bento Creations Section
* Projects are organized into an interlocking split bento panel.
* **Interactive Mockup Projection Deck**: Tracks coordinate mouse movement, projecting laser coordinates, crosshair guide lines, and ambient glows matching the selected project's signature color.
* Uses dynamic key-based image fade-in-zoom transitions to prevent render gaps when active cards switch.
* Houses links to live applications: **S-core** (student freelancing platform), **MV-3** (Max Verstappen Fan Page), and a **MERN Project Management Tool**.

### 4. 📈 Interactive Experience Timeline
* Sleek vertical timeline tracking BCA milestones, Codec Technologies MERN stack internship, MergeX LLP Software Development internship, freelance club launches, and GPA achievements.

### 5. ✉️ Integrated Contact Deck (EmailJS)
* Actionable copy-to-clipboard interaction on the email anchor which displays a confirmation message (`Email Copied! ✓`).
* Fully interactive contact form integrated with **EmailJS** (`@emailjs/browser`) that sends messages directly from the UI.
* Implements full form state handling (`idle`, `sending`, `success`, `error`) and visual user feedback.

### 6. 🛸 Responsive Autohide Navigation Spy
* Floating glass-morphic menu tracking current active viewport layout section.
* Auto-hides on scrolling down to maximize screen estate, and smoothly slides back down `400ms` after scrolling stops.
* Built-in safety prevents hiding whenever the mobile drawer menu is actively open.

### 7. ✨ High-Fidelity Celestial Starfield
* Dynamic interactive canvas particle loop drawing multi-colored stars (white, highlight red, cyan, diamond blue, warm gold).
* Natural sinusoidal twinkling effect with randomized twinkle phases and speeds.
* Magnetic gravity pull that dynamically shifts nearby stars towards the mouse cursor.
* Interactive laser connection lines drawn between close stars and the mouse pointer.
* Real-time shooting stars simulation with randomized angles, speed trails, and color gradient fades.

---

## 🛠️ Technology Stack

* **Core Framework**: React 19 (Declarative component rendering & hooks)
* **Language**: TypeScript (Type safety & compiler checks)
* **Build Server**: Vite (Fast HMR & asset management)
* **Email Integration**: EmailJS (@emailjs/browser)
* **3D WebGL Engine**: Three.js (Vector spaces, shader materials, particle systems)
* **Animation Libraries**: GSAP (Target cursor tracking) & Framer Motion (AnimatePresence layout morphing)
* **Styling**: Tailwind CSS v4 (CSS-first variable configurations, fluid containers)
* **Code Auditing**: Oxlint (High-speed linting)

---

## ⚡ Performance Optimizations (60 FPS Target)

This portfolio has been engineered to maintain a locked, fluid frame rate across low-spec and high-refresh-rate displays:
1. **Compositor-Thread CSS Variables**: Cursor coordinates and 3D card tilt angles in the projects panel are bound directly to CSS variables (`--mouse-x`, `--mouse-y`, `--rotate-x`, `--rotate-y`) on the DOM element. This updates coordinates and tilts via CSS hardware acceleration, triggering **zero React virtual DOM diffing/renders** on mouse movement.
2. **GC Thrashing Prevention**: In the background canvas particle loop, dynamic string allocations for color/opacity styling were replaced with pre-allocated solid RGB strings and canvas-level alpha assignments (`ctx.globalAlpha`). This eliminates garbage collection (GC) stutters.
3. **Safe Concurrent Ref Cleanup**: Captured React mutable refs inside local variables in `useEffect` setups. This prevents race conditions and linter warnings regarding ref mutation during component unmounts.

---

## ⚙️ Local Development

### 1. Environment Configuration
Create a `.env` file in the root directory based on `.env.example`:
```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 2. Installation
Install project dependencies:
```bash
npm install
```

### 3. Launch Dev Server
Run the local Vite development instance:
```bash
npm run dev
```

### 4. Linting
Run Oxlint to check code quality:
```bash
npm run lint
```

### 5. Production Build
Compile and bundle the project assets for hosting:
```bash
npm run build
```

---

## 📂 Project Directory Structure

```
├── public/                 # Static assets (Resume, icons)
│   └── images/             # Project mockup screenshots
├── src/
│   ├── assets/             # Raw asset imports
│   ├── components/         # Modular portfolio pages
│   │   ├── CosmicBento.tsx         # Bento "Who Am I" & Facts
│   │   ├── CosmicJourney.tsx       # Interactive Career Timeline
│   │   ├── CosmicPhilosophy.tsx    # Narrative quotes
│   │   ├── CosmicProjects.tsx      # Mockup deck & creations bento
│   │   ├── CosmicTechDNA.tsx       # Orbit layout & planet rings
│   │   ├── CosmicTraits.tsx        # Focused core traits
│   │   ├── Footer.tsx              # Email copy & socials
│   │   ├── Hero.tsx                # Dynamic headline introduction
│   │   ├── LoadingScreen.tsx       # Initial boot animation
│   │   ├── Navbar.tsx              # Floating scroll spy navigation
│   │   ├── ParticlesBackground.tsx  # Dynamic canvas background particles
│   │   ├── TargetCursor.tsx        # GSAP target bracket cursor
│   │   └── ThreeSun.tsx            # Three.js custom shader core
│   ├── App.tsx             # Root coordinate routing & component mapping
│   ├── index.css           # Global theme variables & Tailwind imports
│   └── main.tsx            # React application entrypoint
├── package.json            # Scripts & project dependencies
└── tsconfig.json           # Compiler rules for TypeScript
```

---

*Designed and engineered with technical precision. © 2026 Lakshmipathy R.*
