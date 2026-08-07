import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import DataConstellation from "../three/DataConstellation";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-ink overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

      <div className="absolute inset-0 opacity-90">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.6} />
            <DataConstellation />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <p className="eyebrow mb-5">DATA ANALYTICS · AI &amp; ML FOUNDATIONS</p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] text-white max-w-3xl">
          Turning raw data<br />into <span className="text-gradient">clear decisions.</span>
        </h1>
        <p className="mt-6 max-w-xl text-mist text-lg leading-relaxed">
          Hi, I'm <span className="text-white font-medium">{profile.name}</span> — a {profile.role.toLowerCase()}
          {" "}building structure out of scattered data with Python, Excel, and a full-stack engineering foundation.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="bg-cyan text-ink font-semibold px-6 py-3 rounded-full hover:brightness-110 transition"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="border border-line text-white px-6 py-3 rounded-full hover:border-cyan hover:text-cyan transition"
          >
            Get in touch
          </a>
        </div>

        <div className="mt-16 flex items-center gap-3 text-mist text-xs font-mono">
          <span className="w-8 h-px bg-line" />
          scroll to explore
        </div>
      </div>
    </section>
  );
}
