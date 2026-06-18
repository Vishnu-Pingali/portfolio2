"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import dynamic from "next/dynamic";

const InteractiveSphere = dynamic(() => import("./InteractiveSphere"), { ssr: false });

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("vishnu.pingali122@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── Ambient background glows ─────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#c8b89a]/[0.04] blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#080808] to-transparent z-10" />
      </div>

      {/* ── Sphere — full center ──────────────────────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative w-[min(90vw,640px)] h-[min(90vw,640px)]"
        >
          {/* "drag to rotate" hint */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="absolute top-0 right-0 text-[9px] font-mono text-[#444440] tracking-widest uppercase z-10 pointer-events-none"
          >
            drag to rotate
          </motion.span>

          <InteractiveSphere />
        </motion.div>
      </div>

      {/* ── Top bar: status + socials ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex items-center justify-between px-6 md:px-12 lg:px-20 pt-32"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-[#888884]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8b89a] animate-pulse" />
          Available for Roles
        </span>
        <div className="flex items-center gap-5">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="text-[#444440] hover:text-[#f0efe9] transition-colors duration-300">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className="text-[#444440] hover:text-[#f0efe9] transition-colors duration-300">
            <Linkedin className="w-4 h-4" />
          </a>
          <div className="relative flex items-center justify-center">
            <button
              onClick={handleCopyEmail}
              aria-label="Copy Email"
              className="text-[#444440] hover:text-[#f0efe9] transition-colors duration-300 relative focus:outline-none"
            >
              <Mail className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: -16, scale: 0.9 }}
                  animate={{ opacity: 1, y: -24, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 -translate-x-1/2 bg-[#121212] text-[#f0efe9] border border-white/[0.08] text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 rounded shadow-lg pointer-events-none z-30 whitespace-nowrap"
                >
                  copied
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom text — overlaid over sphere ───────────────────── */}
      <div className="relative z-20 mt-auto px-6 md:px-12 lg:px-20 pb-16 md:pb-20">
        {/* Glassmorphism text panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl"
        >
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.25em" }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-5"
          >
            Machine Learning Engineer
          </motion.p>

          {/* Name */}
          <div className="overflow-hidden mb-10">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-[clamp(2.6rem,8vw,8rem)] leading-[0.9] tracking-[-0.02em] text-[#f0efe9] uppercase"
            >
              Vishnu{" "}
              <span className="text-warm">Vardhan</span>{" "}
              Pingali
            </motion.h1>
          </div>

          {/* Divider row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-white/[0.07]"
          >
            <p className="max-w-md text-sm text-[#888884] leading-relaxed font-light">
              Specializing in reinforcement learning, safety-critical decision
              systems, and low-latency inference. Experienced at DRDO and
              Airports Authority of India.
            </p>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.5 }}
              className="flex items-center gap-4 shrink-0"
            >
              <a href="#projects"
                className="px-6 py-3 text-sm font-semibold rounded-xl bg-[#f0efe9] text-[#080808] hover:bg-[#c8b89a] transition-all duration-300 active:scale-95">
                Explore Projects
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#expertise"
          className="flex flex-col items-center gap-2 text-[#444440] hover:text-[#888884] transition-colors duration-300"
          aria-label="Scroll down">
          <span className="text-[9px] font-medium tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </a>
      </motion.div>

    </div>
  );
}
