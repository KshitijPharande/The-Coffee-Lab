"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

export default function CoffeeScrollCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Hook scroll progress: tracks scroll position within the 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Apply spring interpolation to smooth the scroll interactions and eliminate jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Helper to build strictly monotonic transforms for opacity and y offsets.
  // Shifting the middle bounds by a tiny fraction (0.001) avoids the range collision (duplicate keys)
  // that would otherwise occur when range width is exactly 0.20.
  const useOverlayTransforms = (start: number, end: number) => {
    const mid1 = start + 0.099;
    const mid2 = end - 0.099;
    const range = [start, mid1, mid2, end];

    const opacity = useTransform(smoothProgress, range, [0, 1, 1, 0], {
      clamp: true,
    });
    const y = useTransform(smoothProgress, range, [20, 0, 0, -20], {
      clamp: true,
    });

    return { opacity, y };
  };

  // Define transitions for each story beat
  const beatA = useOverlayTransforms(0.0, 0.20);
  const beatB = useOverlayTransforms(0.25, 0.45);
  const beatC = useOverlayTransforms(0.50, 0.70);
  const beatD = useOverlayTransforms(0.75, 0.95);

  // Scroll to explore indicator transforms
  const exploreOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0], {
    clamp: true,
  });
  const exploreY = useTransform(smoothProgress, [0, 0.1], [0, -10], {
    clamp: true,
  });

  // Preload all 120 images on mount
  useEffect(() => {
    const totalFrames = 120;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const handleImageLoad = () => {
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
      if (loadedCount === totalFrames) {
        setTimeout(() => {
          setLoading(false);
        }, 600);
      }
    };

    const handleImageError = (url: string) => {
      console.error(`Failed to preload image: ${url}`);
      handleImageLoad();
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      img.onload = handleImageLoad;
      img.onerror = () => handleImageError(img.src);
      loadedImages[i] = img;
    }

    imagesRef.current = loadedImages;

    return () => {
      loadedImages.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, []);

  // Responsive canvas draw logic (fits image inside canvas via contain logic)
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Clear previous drawing state
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = 0;
    let drawHeight = 0;
    let drawX = 0;
    let drawY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      drawX = 0;
      drawY = (canvasHeight - drawHeight) / 2;
    } else {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      drawX = (canvasWidth - drawWidth) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Perform draw whenever the smooth scroll value updates
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (loading) return;
    const index = Math.min(119, Math.max(0, Math.floor(latest * 120)));
    drawFrame(index);
  });

  // Handle canvas scaling and resize listeners
  useEffect(() => {
    if (loading) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = window.devicePixelRatio || 1;
      const navHeight = 72;
      canvas.width = window.innerWidth * dpr;
      canvas.height = (window.innerHeight - navHeight) * dpr;

      // Re-draw the frame matching the current scroll position
      const latestProgress = smoothProgress.get();
      const index = Math.min(119, Math.max(0, Math.floor(latestProgress * 120)));
      drawFrame(index);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [loading, smoothProgress]);

  // Trigger draw on initial render completion
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        drawFrame(0);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-black pt-[72px]">
      {/* Loading experience overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          >
            <div className="flex flex-col items-center space-y-6 max-w-xs w-full px-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <h3 className="text-sm font-semibold tracking-[0.4em] text-white uppercase">
                  THE COFFEE LAB
                </h3>
                <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mt-1">
                  Antigravity Experience
                </p>
              </motion.div>

              <div className="relative flex items-center justify-center w-24 h-24 mt-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="36"
                    className="stroke-white/5"
                    strokeWidth="2"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="36"
                    className="stroke-white"
                    strokeWidth="2"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 36}
                    animate={{
                      strokeDashoffset:
                        2 * Math.PI * 36 * (1 - loadProgress / 100),
                    }}
                    transition={{ ease: "easeOut", duration: 0.2 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-light tracking-widest text-white/95">
                    {loadProgress}%
                  </span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-white shadow-[0_0_8px_#ffffff]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadProgress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky viewport container for Canvas and Scrollytelling elements */}
      <div className="sticky top-[72px] left-0 w-full h-[calc(100vh-72px)] overflow-hidden bg-black flex items-center justify-center">
        {/* Canvas for sequence rendering */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Backdrop radial glow overlay to smoothly fade canvas edges into dark background */}
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none radial-fade" />

        {/* Text Beat overlays */}
        <div className="absolute inset-0 w-full h-full max-w-7xl mx-auto px-6">
          
          {/* Beat A — 0–20% Scroll (Centered) */}
          <motion.div
            style={{ opacity: beatA.opacity, y: beatA.y }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none"
          >
            <h2 className="text-5xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white/90 uppercase text-glow leading-none select-none">
              THE PERFECT POUR
            </h2>
            <p className="mt-4 text-xs md:text-sm tracking-[0.3em] font-light text-white/55 uppercase select-none">
              Precision crafted. Boldly contained.
            </p>
          </motion.div>

          {/* Beat B — 25–45% Scroll (Left Aligned) */}
          <motion.div
            style={{ opacity: beatB.opacity, y: beatB.y }}
            className="absolute inset-y-0 left-6 md:left-16 flex flex-col justify-center text-left p-4 max-w-xl md:max-w-2xl pointer-events-none"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white/90 uppercase text-glow leading-tight select-none">
              UNCONTAINED<br />FLAVOR
            </h2>
            <p className="mt-4 text-xs md:text-sm tracking-[0.2em] font-light text-white/55 uppercase select-none leading-relaxed">
              Rich espresso and creamy milk breaking boundaries.
            </p>
          </motion.div>

          {/* Beat C — 50–70% Scroll (Right Aligned) */}
          <motion.div
            style={{ opacity: beatC.opacity, y: beatC.y }}
            className="absolute inset-y-0 right-6 md:right-16 flex flex-col justify-center text-right p-4 max-w-xl md:max-w-2xl ml-auto pointer-events-none"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white/90 uppercase text-glow leading-tight select-none">
              ANTIGRAVITY<br />AESTHETICS
            </h2>
            <p className="mt-4 text-xs md:text-sm tracking-[0.2em] font-light text-white/55 uppercase select-none leading-relaxed">
              Ingredients suspended in perfect equilibrium.
            </p>
          </motion.div>

          {/* Beat D — 75–95% Scroll (Centered CTA) */}
          <motion.div
            style={{ opacity: beatD.opacity, y: beatD.y }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none"
          >
            <h2 className="text-5xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white/90 uppercase text-glow leading-none select-none">
              THE COFFEE LAB
            </h2>
            <p className="mt-4 text-xs md:text-sm tracking-[0.3em] font-light text-white/55 uppercase select-none mb-8">
              Taste the science.
            </p>
            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: "#ffffff",
                color: "#000000",
                boxShadow: "0 0 25px rgba(255, 255, 255, 0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                alert("Redirecting to Coffee Lab project details...");
              }}
              className="px-8 py-3.5 bg-transparent border border-white/20 hover:border-white text-white font-medium rounded-full uppercase tracking-widest text-xs transition-colors duration-300 pointer-events-auto"
            >
              Explore the Project
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll down to explore indicator */}
        <motion.div
          style={{ opacity: exploreOpacity, y: exploreY }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
        >
          <span className="text-[10px] tracking-[0.35em] text-white/40 uppercase font-medium animate-pulse">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-white/10 mt-3 relative overflow-hidden"
          >
            <motion.div
              animate={{ y: [-48, 48] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
