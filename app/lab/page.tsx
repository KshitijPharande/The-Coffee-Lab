"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function LabPage() {
  const stats = [
    { label: "Extraction Rate", value: "22.4%", desc: "Optimal solubles yield" },
    { label: "Water TDS", value: "120 ppm", desc: "Perfect mineral balance" },
    { label: "Brew Temp", value: "93.5°C", desc: "Precision thermo-stability" },
    { label: "Pressure Profile", value: "9.2 bar", desc: "Saturated grouphead flow" },
  ];

  const methods = [
    {
      title: "CRYOGENIC ROASTING",
      desc: "Beans are rapidly cooled post-roast using liquid nitrogen to instantly lock in volatile aromatic compounds that would normally escape into the atmosphere.",
    },
    {
      title: "VACUUM SIPHON EXTRACTION",
      desc: "Utilizing vapor pressure to draw water through a fine grind in a pure glass chamber, producing an ultra-clean cup with highly expressive acidity.",
    },
    {
      title: "CENTRIFUGAL CLARIFICATION",
      desc: "Spun at 4000 RPM, our milk is clarified to separate heavy proteins, leaving behind a velvety, transparent texture that enhances the coffee's mouthfeel.",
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
          Scientific Formulation
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tighter text-glow uppercase leading-none select-none"
        >
          THE BREWING LAB
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-sm md:text-lg text-white/60 font-light tracking-wide leading-relaxed"
        >
          At The Coffee Lab, we treat coffee not just as a beverage, but as a complex chemical system. Through rigorous temperature profiles, water TDS customization, and pressure regulation, we isolate flavor notes to their purest molecular states.
        </motion.p>
      </div>

      {/* Hero Image & Scientific Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 items-center">
        {/* Generated Image Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 aspect-[4/3] relative rounded-lg overflow-hidden border border-white/10 group shadow-[0_0_40px_rgba(255,255,255,0.02)]"
        >
          <Image
            src="/images/brew_lab.png"
            alt="Brew Lab Equipment"
            fill
            sizes="(max-w-7xl) 100vw, 800px"
            className="object-cover transition-transform duration-700 group-hover:scale-102"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
        </motion.div>

        {/* Real-Time Stats Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="border border-white/5 bg-white/[0.02] p-6 rounded-lg hover:border-white/10 transition-all duration-300"
            >
              <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white/90">
                {stat.value}
              </p>
              <p className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase mt-2">
                {stat.label}
              </p>
              <p className="text-xs text-white/30 font-light mt-1">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Methodology Section */}
      <div className="border-t border-white/10 pt-16">
        <h2 className="text-xl md:text-2xl font-bold tracking-widest text-white/80 uppercase mb-12">
          THE METHODOLOGY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {methods.map((method, i) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex flex-col space-y-4"
            >
              <div className="flex items-center space-x-3">
                <span className="text-[10px] font-mono text-white/30 border border-white/20 px-2 py-0.5 rounded">
                  0{i + 1}
                </span>
                <h3 className="text-xs tracking-[0.3em] font-bold text-white/95">
                  {method.title}
                </h3>
              </div>
              <p className="text-xs text-white/50 font-light leading-relaxed">
                {method.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
