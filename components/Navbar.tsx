"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#modules", label: "Modules" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-background/60">
      <div className="container-section flex h-16 items-center justify-between">
        <Link href="#home" className="flex items-center gap-3 text-white">
          <img src="/logo.jpg" alt="CLOUDnTECH Logo" className="h-8 w-8 rounded-sm object-cover" />
          <span className="brand-text text-xl">
            <span className="brand-cloud">CLOUD</span>
            <span className="brand-n">n</span>
            <span className="brand-tech">TECH</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-gray-300 hover:text-white transition">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Toggle Menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden rounded-md p-2 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-white/10 bg-background/90"
          >
            <div className="container-section py-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-gray-200 py-2" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}


