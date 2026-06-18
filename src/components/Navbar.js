"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { name: "Expertise", href: "#expertise" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Publications", href: "#publications" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.href.slice(1));
      let currentSection = "";

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        currentSection = "publications";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 pt-5 pointer-events-none">
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto max-w-6xl w-full pointer-events-auto transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/90 border border-white/[0.07] rounded-2xl shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "bg-transparent border border-transparent rounded-2xl"
        }`}
      >
        <div className="px-5 md:px-7 py-3.5 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="font-display font-bold text-base tracking-tight text-[#f0efe9] hover:text-[#c8b89a] transition-colors duration-300"
          >
            VP.
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200"
                >
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive ? "text-[#c8b89a]" : "text-[#888884] hover:text-[#f0efe9]"
                    }`}
                  >
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="active-indicator"
                      className="absolute inset-0 bg-white/[0.05] border border-white/[0.08] rounded-lg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="hidden md:block w-[1px]" />

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[#888884] hover:text-[#f0efe9] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/[0.06] rounded-b-2xl"
            >
              <div className="px-5 py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === item.href.slice(1)
                        ? "bg-white/[0.06] text-[#c8b89a]"
                        : "text-[#888884] hover:bg-white/[0.04] hover:text-[#f0efe9]"
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
