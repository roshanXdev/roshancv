import { useRef, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';

const checkWebGL = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl');
    return !!ctx;
  } catch {
    return false;
  }
};

const LiquidBackground = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  useFrame((state) => {
    const { clock, mouse } = state;
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime();
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.lerp(mouse, 0.05);
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        transparent
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={`
          uniform float uTime; uniform vec2 uMouse; varying vec2 vUv;
          void main() {
            vec2 uv = vUv; float t = uTime * 0.15;
            vec2 m = uMouse * 0.1;
            float color = smoothstep(0.0, 1.0, (sin(uv.x * 8.0 + t + m.x * 12.0) + sin(uv.y * 6.0 - t + m.y * 12.0)) * 0.5 + 0.5);
            gl_FragColor = vec4(mix(vec3(0.005), vec3(0.05), color), 1.0);
          }
        `}
      />
    </mesh>
  );
};

const Monolith = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[13, 1]} />
        <MeshDistortMaterial color="#0a0a0a" speed={4} distort={0.4} roughness={0.05} metalness={1.0} />
      </mesh>
    </Float>
  );
};

export const HeroComponent = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [webGLSupported, setWebGLSupported] = useState(false);

  useEffect(() => {
    setWebGLSupported(checkWebGL());
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(revealRef.current,
        { filter: "blur(30px)", opacity: 0, scale: 1.02 },
        { filter: "blur(0px)", opacity: 1, scale: 1, duration: 2.2, ease: "expo.out" }
      );

      gsap.from(".command-cell", {
        x: 60, opacity: 0, stagger: 0.1, duration: 1.5, ease: "power4.out", delay: 1, clearProps: "all"
      });

      const handleMouseMove = (e: MouseEvent) => {
        if (!ctaRef.current) return;
        const rect = ctaRef.current.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
        if (dist < 150) {
          gsap.to(ctaRef.current, {
            x: (e.clientX - (rect.left + rect.width / 2)) * 0.4,
            y: (e.clientY - (rect.top + rect.height / 2)) * 0.4,
            duration: 0.6
          });
        } else {
          gsap.to(ctaRef.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
        }
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen overflow-hidden bg-[#020202]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        {webGLSupported ? (
          <Canvas
            camera={{ position: [0, 0, 60], fov: 35 }}
            gl={{ alpha: true, antialias: true, failIfMajorPerformanceCaveat: false }}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
            <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#4ea8de" />
            <LiquidBackground />
            <Monolith />
          </Canvas>
        ) : (
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_#0d0d1a_0%,_#020202_70%)]" />
        )}
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-screen p-8 md:p-14 lg:p-20 gap-10">
        <div ref={revealRef} className="flex-1 flex flex-col justify-center py-24 md:py-0 max-w-3xl">
          <div className="mb-6 flex flex-wrap gap-2 text-[11px] tracking-[0.2em] text-white/40 font-mono uppercase">
            <span>Software Engineer</span>
            <span className="text-white/20">///</span>
            <span>ML Specialist</span>
            <span className="text-white/20">///</span>
            <span>Data Engineer</span>
          </div>

          <h1 className="text-[clamp(4rem,10vw,11rem)] font-black tracking-tighter leading-[0.87] text-white uppercase">
            ROSHAN
          </h1>
          <h1 className="text-[clamp(4rem,10vw,11rem)] font-black tracking-tighter leading-[0.87] text-outline uppercase">
            SINGH
          </h1>

          <p className="mt-8 font-mono text-[11px] text-white/40 uppercase tracking-[0.35em] max-w-sm leading-relaxed">
            Deterministic pipelines. Scalable ML systems. Robust AI infrastructure.
          </p>

          <div className="mt-12">
            <Link href="/experience" data-testid="link-view-work">
              <button
                ref={ctaRef}
                className="group flex items-center gap-4 w-fit"
                data-testid="button-view-work"
              >
                <div className="w-14 h-14 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white transition-all duration-500 overflow-hidden">
                  <ChevronRight className="w-5 h-5 stroke-white group-hover:stroke-black transition-colors duration-500" />
                </div>
                <span className="font-mono text-[11px] font-bold text-white uppercase tracking-[0.2em]">
                  View My Work
                </span>
              </button>
            </Link>
          </div>
        </div>

        <div className="w-full md:w-72 lg:w-80 flex-shrink-0 flex flex-col gap-4 z-20">
          <div className="command-cell glass-panel p-6 sm:p-7" data-testid="card-availability">
            <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block mb-3">001 // AVAILABILITY</span>
            <div className="flex justify-between items-end mt-2">
              <h4 className="text-2xl font-bold text-white tracking-tighter">Open to Work</h4>
              <div className="h-[2px] w-20 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[60%] animate-loading" />
              </div>
            </div>
          </div>

          <div className="command-cell glass-panel p-6 sm:p-7" data-testid="card-problem-solving">
            <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block mb-3">002 // PROBLEM SOLVING</span>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex justify-between text-[10px] font-mono text-white/50">
                <span>Algorithms Solved</span>
                <span>500+</span>
              </div>
              <div className="h-[1px] w-full bg-white/5" />
              <div className="flex justify-between text-[10px] font-mono text-white/50">
                <span>ML Systems Built</span>
                <span>10+</span>
              </div>
            </div>
          </div>

          <div className="command-cell glass-panel p-6 sm:p-7" data-testid="card-expertise">
            <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block mb-3">003 // EXPERTISE</span>
            <h3 className="text-sm font-medium text-white/70 mt-3 leading-snug">
              Transforming raw data into <span className="italic text-white">production-grade intelligence</span>.
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};
