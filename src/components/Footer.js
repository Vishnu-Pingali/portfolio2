"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("vishnu.pingali122@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full border-t border-white/[0.07] bg-[#080808] py-10 px-6 md:px-12 lg:px-20 mt-auto relative z-10">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Name + Copyright */}
        <div className="flex flex-col gap-1.5">
          <span className="font-display font-black text-base tracking-tight text-[#f0efe9] uppercase">
            Vishnu Vardhan Pingali
          </span>
          <p className="text-xs text-[#444440]">
            © {currentYear} · ML Engineer · Real-Time AI Systems & RL
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center">
            <button
              onClick={handleCopyEmail}
              aria-label="Copy Email"
              className="p-2 text-[#444440] hover:text-[#c8b89a] transition-colors duration-300 relative focus:outline-none"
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
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 text-[#444440] hover:text-[#c8b89a] transition-colors duration-300"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 text-[#444440] hover:text-[#c8b89a] transition-colors duration-300"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
