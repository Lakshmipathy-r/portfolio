import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeSun() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 128;
    const height = container.clientHeight || 128;

    // --- RENDERER ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ReinhardToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // --- SCENE & CAMERA ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // --- SHADERS ---
    const sunVertex = `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      
      void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const sunFragment = `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      // Classic Perlin Noise
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
      
      float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy) );
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m ;
          m = m*m ;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 a0 = x - floor(x + 0.5);
          m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
      }

      void main() {
          float noise = snoise(vUv * 5.0 + uTime * 0.1);
          noise += 0.5 * snoise(vUv * 10.0 - uTime * 0.2);
          
          vec3 color1 = vec3(1.0, 0.35, 0.0); // Flame Orange
          vec3 color2 = vec3(1.0, 0.85, 0.0); // Bright Yellow
          vec3 color3 = vec3(0.2, 0.02, 0.0); // Deep Dark Red
          
          vec3 baseColor = mix(color1, color2, noise);
          baseColor = mix(baseColor, color3, clamp(snoise(vUv * 3.0 + uTime * 0.05), 0.0, 1.0));

          // Fresnel for glow edge
          float fresnel = pow(1.0 - dot(vNormal, normalize(vViewPosition)), 2.0);
          vec3 finalColor = baseColor + fresnel * 0.6 * color2;

          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const glowFragment = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      uniform float uTime;

      void main() {
          float intensity = pow(0.6 - dot(vNormal, normalize(vViewPosition)), 4.0);
          vec3 glowColor = vec3(1.0, 0.45, 0.05); // Sun Flare corona
          float pulse = 0.85 + 0.15 * sin(uTime * 2.5);
          gl_FragColor = vec4(glowColor * pulse, intensity);
      }
    `;

    // --- GEOMETRIES ---
    const sunGeometry = new THREE.SphereGeometry(3, 64, 64);
    const sunMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: sunVertex,
      fragmentShader: sunFragment,
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    // Glow sphere (corona overlay)
    const glowGeometry = new THREE.SphereGeometry(3.15, 64, 64);
    const glowMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: sunVertex,
      fragmentShader: glowFragment,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glow);

    // --- SOLAR FLARE WIND PARTICLES ---
    const particleCount = 120;
    const particlesGeom = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particleRadii = new Float32Array(particleCount);
    const particleAngles = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const r = 3.25 + Math.random() * 2.0; // Orbiting close to the Sun's surface
      const theta = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 1.2;

      posArray[i * 3] = r * Math.cos(theta);
      posArray[i * 3 + 1] = r * Math.sin(theta);
      posArray[i * 3 + 2] = z;

      particleSpeeds[i] = 0.02 + Math.random() * 0.04;
      particleRadii[i] = r;
      particleAngles[i] = theta;
    }
    particlesGeom.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0xffaa44,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particleSystem);

    // --- LIGHTING ---
    const pointLight = new THREE.PointLight(0xff9900, 2.5, 30);
    scene.add(pointLight);
    const ambientLight = new THREE.AmbientLight(0x222222);
    scene.add(ambientLight);

    // --- INTERACTIVE MOUSE ROTATION ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalized coordinates from -0.5 to 0.5
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // --- ANIMATION LOOP ---
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Update uniforms
      sunMaterial.uniforms.uTime.value = elapsedTime;
      glowMaterial.uniforms.uTime.value = elapsedTime;

      // Regular self-rotations
      sun.rotation.y = elapsedTime * 0.12;
      glow.rotation.y = elapsedTime * 0.12;

      // Mouse interactive camera rotation
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      camera.position.x = targetX * 3.5;
      camera.position.y = -targetY * 3.5;
      camera.lookAt(0, 0, 0);

      // Animate solar wind particles
      const positions = particlesGeom.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        particleAngles[i] += particleSpeeds[i] * 0.18;
        const r = particleRadii[i] + 0.1 * Math.sin(elapsedTime * 2.5 + i);
        positions[i * 3] = r * Math.cos(particleAngles[i]);
        positions[i * 3 + 1] = r * Math.sin(particleAngles[i]);
      }
      particlesGeom.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE ---
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || width;
        const h = entry.contentRect.height || height;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      sunGeometry.dispose();
      sunMaterial.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-transparent" 
    />
  );
}
