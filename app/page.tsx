"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import CoffeeScrollCanvas from "@/components/CoffeeScrollCanvas";

export default function Home() {
  const features = [
    {
      title: "Molecular Menu",
      desc: "Explore our categorized formulary featuring deconstructed lattes, nitrogenized milk clouds, and cryo-extracted single origins.",
      link: "/menu",
      action: "View Formulary",
    },
    {
      title: "The Extraction Lab",
      desc: "Analyze our real-time statistics, TDS water mineral profiles, and temperature curves optimized for molecular clarity.",
      link: "/lab",
      action: "Explore Science",
    },
    {
      title: "Architectural Space",
      desc: "View Station seating layouts cast in raw concrete, machined black oxide steel bars, and our pressurized glass roaster capsule.",
      link: "/spaces",
      action: "View Gallery",
    },
  ];

  return (
    <main className="relative min-h-screen bg-black selection:bg-white/20 selection:text-white">
      {/* Immersive Scroll-Linked Canvas Animation Intro (Takes 400vh) */}
      <CoffeeScrollCanvas />

      {/* Landing Page Content below the Canvas Intro */}
      <div className="relative bg-black z-20">
        
        {/* Section 1: Brand Philosophy Grid */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="text-[10px] tracking-[0.4em] text-white/45 uppercase block mb-3"
              >
                Brand Philosophy
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold tracking-tighter text-glow uppercase leading-none select-none"
              >
                ARTISAN ROASTING MEET CHEMICAL PRECISION
              </motion.h2>
            </div>
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm md:text-base text-white/60 font-light tracking-wide leading-relaxed"
              >
                We do not believe in standard brewing. Every extraction is a calculated formulation. By analyzing water TDS PPM, regulating gas pressure, and clarified milk density thresholds, we isolate flavors to their absolute molecular heights. The Coffee Lab is where science meets your palate.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Links to pages */}
        <section className="py-24 bg-zinc-950/40 border-t border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-16">
              <span className="text-[10px] tracking-[0.4em] text-white/40 uppercase block mb-2 font-mono">
                SYSTEM SECTORS
              </span>
              <h3 className="text-xl md:text-2xl font-bold tracking-widest text-white/80 uppercase">
                EXPLORE THE LAB SECTIONS
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 rounded-lg flex flex-col justify-between h-72 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(255,255,255,0.01)]"
                >
                  <div>
                    <h4 className="text-sm font-bold tracking-widest uppercase text-white/90 group-hover:text-white transition-colors duration-200">
                      {feature.title}
                    </h4>
                    <p className="mt-4 text-xs text-white/45 font-light leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                  <Link href={feature.link} className="inline-flex items-center text-[10px] tracking-[0.25em] uppercase text-white/60 group-hover:text-white transition-colors duration-200 mt-6">
                    {feature.action}
                    <svg
                      className="w-3.5 h-3.5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Contact Seat Reservation Call-to-Action */}
        <section className="py-32 px-6 md:px-12 text-center max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] tracking-[0.4em] text-white/40 uppercase block mb-3 font-mono"
          >
            SESSION REGISTRATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-7xl font-extrabold tracking-tighter text-glow uppercase leading-none mb-6"
          >
            SECURE YOUR STATION
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs md:text-sm text-white/50 font-light max-w-lg mx-auto leading-relaxed mb-10"
          >
            Log your preferred extraction parameters, reserve concrete bench seating, and interact with our molecular baristas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="/contact">
              <button className="px-8 py-3.5 bg-white text-black hover:bg-white/90 text-2xs tracking-[0.25em] font-semibold uppercase rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]">
                Reserve Lab Session
              </button>
            </Link>
          </motion.div>
        </section>

        {/* Minimal Footer */}
        <footer className="py-12 border-t border-white/5 text-center text-[9px] font-mono tracking-widest text-white/30 uppercase max-w-7xl mx-auto px-6">
          <p>© {new Date().getFullYear()} THE COFFEE LAB. ALL SYSTEMS LOGGED.</p>
        </footer>

      </div>
    </main>
  );
}
