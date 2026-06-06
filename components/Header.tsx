"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "The Lab", href: "/lab" },
    { name: "Menu", href: "/menu" },
    { name: "Spaces", href: "/spaces" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px] px-6 py-6 md:px-12 flex justify-between items-center select-none">
      {/* Premium Logo */}
      <Link href="/" className="flex items-center space-x-3 pointer-events-auto group">
        <span className="text-white text-xs md:text-sm font-semibold tracking-[0.4em] uppercase transition-all duration-300 group-hover:text-glow">
          THE COFFEE LAB
        </span>
      </Link>

      {/* Navigation Links */}
      <nav className="hidden md:flex space-x-10 pointer-events-auto">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 py-1"
              style={{ color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.5)" }}
            >
              {link.name}
              {isActive && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-white shadow-[0_0_8px_#ffffff]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Dynamic CTA */}
      <div className="pointer-events-auto">
        <Link href="/contact">
          <button className="px-5 py-2 border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white rounded-full text-[9px] tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]">
            Reserve Seat
          </button>
        </Link>
      </div>
    </header>
  );
}
