"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SpacesPage() {
  const elements = [
    {
      title: "THE BREW BAR",
      accent: "Machined Black Oxide Steel",
      desc: "An monolithic under-counter modular brewing system. Water taps emerge seamlessly from matte metal blocks, keeping sightlines clear and maintaining the clean lab aesthetic.",
    },
    {
      title: "THE ROASTER VESSEL",
      accent: "Double-Walled Borosilicate Glass",
      desc: "Our custom fluid-bed roaster sits in a glass-enclosed pressurized capsule. Guests can watch the entire centrifugal convection roasting cycle in real time.",
    },
    {
      title: "THE LOUNGE AREA",
      accent: "Cast Concrete & Virgin Wool",
      desc: "Low-profile benches cast in raw concrete provide structured, architectural seating. Accented with warm wool upholstery, the space is a study in raw industrial comfort.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 max-w-7xl mx-auto pb-24 selection:bg-white/20 selection:text-white">
      {/* Page Title & Intro */}
      <div className="max-w-3xl mb-16 md:mb-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.4em] text-white/45 uppercase mb-3"
        >
          Architectural Layout
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tighter text-glow uppercase leading-none select-none"
        >
          OUR SPACES
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-sm md:text-lg text-white/60 font-light tracking-wide leading-relaxed"
        >
          Designed by award-winning architects, our space embodies clinical minimalism. We stripped away standard coffee shop clutter to create a sensory deprivation environment that helps you focus completely on the molecular flavor profiles of our extracts.
        </motion.p>
      </div>

      {/* Panoramic Interior Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full aspect-[21/9] relative rounded-lg overflow-hidden border border-white/10 mb-20 group shadow-[0_0_40px_rgba(255,255,255,0.02)]"
      >
        <Image
          src="/images/cafe_interior.png"
          alt="Cafe Interior Layout"
          fill
          sizes="(max-w-7xl) 100vw, 1200px"
          className="object-cover transition-transform duration-700 group-hover:scale-101"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent pointer-events-none" />
      </motion.div>

      {/* Architectural Element Description Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8 border-t border-white/10">
        {elements.map((el, i) => (
          <motion.div
            key={el.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="flex flex-col space-y-4"
          >
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-wider text-white/30 uppercase">
                STATION 0{i + 1}
              </span>
              <h3 className="text-sm tracking-[0.25em] font-bold text-white/95 uppercase">
                {el.title}
              </h3>
              <p className="text-[10px] tracking-widest text-white/45 italic uppercase font-light">
                {el.accent}
              </p>
            </div>
            <p className="text-xs text-white/50 font-light leading-relaxed">
              {el.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
