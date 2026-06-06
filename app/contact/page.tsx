"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    extraction: "Balanced (20.5% Yield)",
    station: "Siphon Glass Counter",
    notes: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please specify log details (Name & Email).");
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 max-w-7xl mx-auto pb-24 selection:bg-white/20 selection:text-white">
      {/* Page Title & Intro */}
      <div className="max-w-3xl mb-16 md:mb-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.4em] text-white/45 uppercase mb-3"
        >
          Secure Session
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tighter text-glow uppercase leading-none select-none"
        >
          RESERVE A SEAT
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-sm text-white/60 font-light tracking-wide leading-relaxed"
        >
          Log your scientific extraction profiles and register your details to secure a station seat at our concrete brew bar.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Reservation Form (Formulary Log Sheet) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                onSubmit={handleSubmit}
                className="space-y-6 bg-white/[0.01] p-6 md:p-8 border border-white/5 rounded-lg relative overflow-hidden"
              >
                {/* Micro Ambient Glow behind form */}
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

                {/* Log Header */}
                <div className="border-b border-white/10 pb-4 mb-6">
                  <span className="text-[10px] font-mono tracking-wider text-white/40 uppercase block">
                    FORMULARY LOG SHEET // COFFEE.LAB
                  </span>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
                    01. Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white rounded px-4 py-3 text-xs tracking-wider uppercase text-white/90 outline-none transition-colors duration-300"
                    placeholder="Enter full name"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
                    02. Secure Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white rounded px-4 py-3 text-xs tracking-wider text-white/90 outline-none transition-colors duration-300"
                    placeholder="Enter email address"
                  />
                </div>

                {/* Profile Select */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
                      03. Extraction Yield
                    </label>
                    <select
                      value={formData.extraction}
                      onChange={(e) => setFormData({ ...formData, extraction: e.target.value })}
                      className="w-full bg-black border border-white/10 focus:border-white rounded px-4 py-3 text-xs tracking-wider uppercase text-white/90 outline-none transition-colors duration-300 cursor-pointer"
                    >
                      <option>Balanced (20.5% Yield)</option>
                      <option>High Acid (19.0% Yield)</option>
                      <option>Full Extraction (23.2% Yield)</option>
                      <option>Clarified Molecular Style</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
                      04. Lab Station
                    </label>
                    <select
                      value={formData.station}
                      onChange={(e) => setFormData({ ...formData, station: e.target.value })}
                      className="w-full bg-black border border-white/10 focus:border-white rounded px-4 py-3 text-xs tracking-wider uppercase text-white/90 outline-none transition-colors duration-300 cursor-pointer"
                    >
                      <option>Siphon Glass Counter</option>
                      <option>Nitro Drip Counter</option>
                      <option>Raw Concrete Bench</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
                    05. Special Notes / Custom TDS Request
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    className="w-full bg-black border border-white/10 focus:border-white rounded px-4 py-3 text-xs tracking-wider uppercase text-white/90 outline-none transition-colors duration-300 resize-none"
                    placeholder="Enter additional parameters (e.g. oat milk, extra clarity)"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 border border-white/20 hover:border-white bg-white/5 hover:bg-white text-black hover:text-black font-semibold rounded uppercase tracking-widest text-[10px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  Log Reservation
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/[0.01] border border-white p-8 rounded-lg relative overflow-hidden text-center space-y-6"
              >
                {/* Check Animation */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-white bg-white/5 mx-auto">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-bold tracking-[0.3em] text-white uppercase">
                    RESERVATION LOGGED
                  </h3>
                  <p className="text-xs text-white/50 font-light max-w-sm mx-auto">
                    Your session coordinates have been stored. A confirmation ticket has been dispatched to {formData.email}.
                  </p>
                </div>

                <div className="border-t border-b border-white/5 py-4 space-y-2 text-[10px] font-mono text-left max-w-xs mx-auto">
                  <div>
                    <span className="text-white/30 uppercase">ID: </span>
                    <span className="text-white/80">LAB-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                  <div>
                    <span className="text-white/30 uppercase">GUEST: </span>
                    <span className="text-white/80 uppercase">{formData.name}</span>
                  </div>
                  <div>
                    <span className="text-white/30 uppercase">YIELD: </span>
                    <span className="text-white/80 uppercase">{formData.extraction}</span>
                  </div>
                  <div>
                    <span className="text-white/30 uppercase">STATION: </span>
                    <span className="text-white/80 uppercase">{formData.station}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white rounded text-[9px] tracking-[0.2em] uppercase transition-all duration-300"
                >
                  Book Another Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Location Coordinates & Details */}
        <div className="lg:col-span-5 space-y-10">
          {/* Coordinates Block */}
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
              COORDINATES // SECTOR A
            </span>
            <div className="space-y-2">
              <p className="text-2xl font-extrabold tracking-tight text-white/90">
                37.7749° N, 122.4194° W
              </p>
              <p className="text-xs text-white/50 font-light leading-relaxed">
                404 Void Street, Suite 00, Black District.<br />
                Located inside the decommissioned factory warehouse.
              </p>
            </div>
          </div>

          {/* Operating Parameters Block */}
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
              OPERATING PARAMETERS
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs font-light text-white/60">
              <div>
                <p className="font-semibold text-white/90">MON — FRI</p>
                <p className="mt-1">07:00 — 19:00 PST</p>
              </div>
              <div>
                <p className="font-semibold text-white/90">SAT — SUN</p>
                <p className="mt-1">08:00 — 20:00 PST</p>
              </div>
            </div>
          </div>

          {/* Contact Methods Block */}
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase block">
              SECURE CONNECT
            </span>
            <div className="space-y-2 text-xs font-light text-white/50">
              <p>
                <span className="font-semibold text-white/80">LINK: </span>
                connect@coffeelab.xyz
              </p>
              <p>
                <span className="font-semibold text-white/80">COMMS: </span>
                +1 (555) 948-2038
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
