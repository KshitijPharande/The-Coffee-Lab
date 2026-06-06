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

  // Responsive canvas draw logic
  // Desktop (landscape): pure CONTAIN — full image visible, no crop
  // Mobile (portrait): boosted CONTAIN — scales up ~1.3x to fill more vertical space
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Clear to pure black (matches page background)
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = 0;
    let drawHeight = 0;
    let drawX = 0;
    let drawY = 0;

    // CONTAIN logic: fit entire image inside canvas, center it
    if (imgRatio > canvasRatio) {
      // Image is wider — fit to canvas width, letterbox top/bottom
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      drawX = 0;
      drawY = (canvasHeight - drawHeight) / 2;
    } else {
      // Image is taller — fit to canvas height, pillarbox left/right
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      drawX = (canvasWidth - drawWidth) / 2;
      drawY = 0;
    }

    // Mobile portrait boost: scale up the image so it fills more of the
    // vertical space. Only applies when canvas is portrait (mobile).
    // 1.35x gives a nice balance — much bigger than contain, but less
    // aggressive than full cover. Edge gradients hide the cropped edges.
    const isPortrait = canvasHeight > canvasWidth;
    if (isPortrait) {
      const scale = 1.35;
      const newW = drawWidth * scale;
      const newH = drawHeight * scale;
      drawX = (canvasWidth - newW) / 2;
      drawY = (canvasHeight - newH) / 2;
      drawWidth = newW;
      drawHeight = newH;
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
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Heavy edge-blending gradient overlays — mobile uses percentage-based heights to fully cover edges */}
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-[35%] md:h-56 bg-gradient-to-b from-black via-black/80 md:via-black/70 to-transparent pointer-events-none z-10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[35%] md:h-56 bg-gradient-to-t from-black via-black/80 md:via-black/70 to-transparent pointer-events-none z-10" />
        {/* Left fade */}
        <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black via-black/60 md:via-black/50 to-transparent pointer-events-none z-10" />
        {/* Right fade */}
        <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black via-black/60 md:via-black/50 to-transparent pointer-events-none z-10" />

        {/* Text Beat overlays — positioned to avoid the cup at each scroll phase */}
        <div className="absolute inset-0 w-full h-full z-20">
          
          {/* Beat A — 0–20% Scroll (Left side) */}
          <motion.div
            style={{ opacity: beatA.opacity, y: beatA.y }}
            className="absolute top-8 left-4 md:top-auto md:inset-y-0 md:left-12 flex flex-col justify-start md:justify-center text-left max-w-[55%] md:max-w-[35%] pointer-events-none"
          >
            <h2 className="text-3xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white uppercase leading-none select-none drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
              THE PERFECT POUR
            </h2>
            <p className="mt-3 md:mt-4 text-[10px] md:text-sm tracking-[0.3em] font-medium text-white/80 uppercase select-none drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
              Precision crafted. Boldly contained.
            </p>
          </motion.div>

          {/* Beat B — 25–45% Scroll (Far left — cup is center-right) */}
          <motion.div
            style={{ opacity: beatB.opacity, y: beatB.y }}
            className="absolute top-8 left-4 md:top-auto md:inset-y-0 md:left-12 flex flex-col justify-start md:justify-center text-left max-w-[50%] md:max-w-[30%] pointer-events-none"
          >
            <h2 className="text-2xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white uppercase leading-tight select-none drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
              UNCONTAINED<br />FLAVOR
            </h2>
            <p className="mt-3 md:mt-4 text-[10px] md:text-sm tracking-[0.2em] font-medium text-white/80 uppercase select-none leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
              Rich espresso and creamy milk breaking boundaries.
            </p>
          </motion.div>

          {/* Beat C — 50–70% Scroll (Right side — cup shifts left) */}
          <motion.div
            style={{ opacity: beatC.opacity, y: beatC.y }}
            className="absolute top-8 right-4 md:top-auto md:inset-y-0 md:right-12 flex flex-col justify-start md:justify-center text-right max-w-[50%] md:max-w-[30%] ml-auto pointer-events-none"
          >
            <h2 className="text-2xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white uppercase leading-tight select-none drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
              ANTIGRAVITY<br />AESTHETICS
            </h2>
            <p className="mt-3 md:mt-4 text-[10px] md:text-sm tracking-[0.2em] font-medium text-white/80 uppercase select-none leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
              Ingredients suspended in perfect equilibrium.
            </p>
          </motion.div>

          {/* Beat D — 75–95% Scroll (Bottom with dark backdrop — cup is center) */}
          <motion.div
            style={{ opacity: beatD.opacity, y: beatD.y }}
            className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end text-center pb-12 md:pb-16 pointer-events-none"
          >
            {/* Dark gradient backdrop so text is readable over the cup */}
            <div className="absolute inset-x-0 bottom-0 h-64 md:h-72 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center">
              <h2 className="text-3xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white uppercase leading-none select-none drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
                THE COFFEE LAB
              </h2>
              <p className="mt-3 md:mt-4 text-[10px] md:text-sm tracking-[0.3em] font-medium text-white/80 uppercase select-none mb-5 md:mb-6 drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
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
                className="px-8 py-3.5 bg-transparent border border-white/20 hover:border-white text-white font-medium rounded-full uppercase tracking-widest text-xs transition-colors duration-300 pointer-events-auto w-fit"
              >
                Explore the Project
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll down to explore indicator */}
        <motion.div
          style={{ opacity: exploreOpacity, y: exploreY }}
          className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20"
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
