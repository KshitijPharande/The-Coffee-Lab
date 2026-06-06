"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  name: string;
  price: string;
  desc: string;
  notes: string;
  stats: { ph: string; extraction: string; origin: string };
}

export default function MenuPage() {
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  const categories = [
    {
      title: "Molecular Espresso",
      items: [
        {
          name: "Antigravity Latte",
          price: "$9.50",
          desc: "Centrifugally clarified milk topped with cold-pressed double espresso, suspended in perfect density tiers.",
          notes: "Velvety mouthfeel with subtle notes of lavender oil, caramel crust, and stone fruit.",
          stats: { ph: "5.4", extraction: "21.8%", origin: "Ethiopia Yirgacheffe" },
        },
        {
          name: "Deconstructed Cappuccino",
          price: "$8.00",
          desc: "Spherical espresso core surrounded by micro-textured nitrogenized milk cloud and raw organic cacao dust.",
          notes: "Intense cocoa bitterness balanced by sweet, light milk cream.",
          stats: { ph: "5.2", extraction: "22.1%", origin: "Colombia Supremo" },
        },
        {
          name: "Smoked Espresso Tonic",
          price: "$8.50",
          desc: "Espresso shot infused with applewood smoke, layered over artisanal tonic water and elderflower mist.",
          notes: "Crisp, botanical acidity with a rich, smoky undertone that lingers pleasantly.",
          stats: { ph: "4.8", extraction: "19.5%", origin: "Costa Rica Tarrazu" },
        },
      ],
    },
    {
      title: "Slow Drip & Siphon",
      items: [
        {
          name: "Siphon Geisha",
          price: "$11.00",
          desc: "Vacuum glass chamber extraction of Geisha beans, optimized for high clarity and floral aromatics.",
          notes: "Extremely tea-like body with aromas of jasmine, bergamot, and sweet orange blossom.",
          stats: { ph: "5.6", extraction: "20.2%", origin: "Panama Esmeralda" },
        },
        {
          name: "Nitro Cold Drip",
          price: "$7.50",
          desc: "24-hour slow drip extraction under refrigeration, charged with nitrogen gas on tap for a creamy head.",
          notes: "Creamy, naturally sweet chocolate-milk texture without any dairy or added sugar.",
          stats: { ph: "5.5", extraction: "22.4%", origin: "Kenya AA" },
        },
        {
          name: "Cryo-Extracted Elixir",
          price: "$13.00",
          desc: "Freeze-concentrated cold brew, removing water ice to double the flavor complexity and natural sweetness.",
          notes: "Syrupy, dark molasses body with intense dark berry and port wine notes.",
          stats: { ph: "5.1", extraction: "24.0%", origin: "Sumatra Mandheling" },
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 max-w-7xl mx-auto pb-24 selection:bg-white/20 selection:text-white">
      {/* Page Title & Intro */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.4em] text-white/45 uppercase mb-3"
        >
          Menu Formulary
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tighter text-glow uppercase leading-none select-none"
        >
          THE FORMULARY
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-sm text-white/60 font-light tracking-wide leading-relaxed"
        >
          Click on any compound formulation below to analyze its molecular composition, pH profiles, and specific tasting notes.
        </motion.p>
      </div>

      {/* Main Grid: Menu lists & Feature Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Menu Items List */}
        <div className="lg:col-span-7 space-y-12">
          {categories.map((category, catIndex) => (
            <div key={category.title} className="space-y-6">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: catIndex * 0.2 }}
                className="text-[10px] tracking-[0.35em] font-bold text-white/40 uppercase border-b border-white/10 pb-3"
              >
                {category.title}
              </motion.h2>

              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: catIndex * 0.2 + itemIndex * 0.1 }}
                    onClick={() => setActiveItem(activeItem?.name === item.name ? null : item)}
                    className={`p-6 border rounded-lg cursor-pointer transition-all duration-300 select-none bg-white/[0.01] ${
                      activeItem?.name === item.name
                        ? "border-white bg-white/[0.03] shadow-[0_0_25px_rgba(255,255,255,0.03)]"
                        : "border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-sm font-bold tracking-widest uppercase text-white/90">
                        {item.name}
                      </h3>
                      <span className="text-xs font-semibold text-white/70 font-mono">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-white/50 font-light leading-relaxed">
                      {item.desc}
                    </p>

                    {/* Expandable chemistry stats panel */}
                    <AnimatePresence>
                      {activeItem?.name === item.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-white/5 space-y-4"
                        >
                          <div className="grid grid-cols-3 gap-4 bg-black/40 p-3 rounded border border-white/5 text-[10px]">
                            <div>
                              <span className="block text-white/30 uppercase tracking-wider font-mono">
                                ORIGIN
                              </span>
                              <span className="font-semibold text-white/80 uppercase mt-0.5 block truncate">
                                {item.stats.origin}
                              </span>
                            </div>
                            <div>
                              <span className="block text-white/30 uppercase tracking-wider font-mono">
                                pH PROFILE
                              </span>
                              <span className="font-semibold text-white/80 uppercase mt-0.5 block">
                                {item.stats.ph}
                              </span>
                            </div>
                            <div>
                              <span className="block text-white/30 uppercase tracking-wider font-mono">
                                EXTRACTION
                              </span>
                              <span className="font-semibold text-white/80 uppercase mt-0.5 block">
                                {item.stats.extraction}
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className="text-[10px] text-white/30 uppercase tracking-wider font-mono block">
                              TASTING NOTES
                            </span>
                            <span className="text-xs text-white/70 font-light mt-1 block leading-relaxed italic">
                              &ldquo;{item.notes}&rdquo;
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Image Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 sticky top-32 space-y-6"
        >
          <div className="aspect-[4/5] relative rounded-lg overflow-hidden border border-white/10 group shadow-[0_0_40px_rgba(255,255,255,0.01)]">
            <Image
              src="/images/menu_latte.png"
              alt="Signature Latte"
              fill
              sizes="(max-w-7xl) 100vw, 500px"
              className="object-cover transition-transform duration-700 group-hover:scale-102"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
          </div>
          <div className="text-center">
            <h4 className="text-[10px] tracking-[0.3em] font-semibold text-white/50 uppercase">
              FEATURED EXTRACT
            </h4>
            <p className="text-xs font-light text-white/35 uppercase mt-1">
              Molecular Antigravity Latte
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
