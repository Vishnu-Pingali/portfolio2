"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Expertise from "@/components/Expertise";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Footer from "@/components/Footer";

// Reusable scroll-reveal wrapper
function Section({ id, children, className = "" }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#080808] overflow-hidden">
      <Navbar />

      {/* Hero has its own internal animations — no outer wrapper needed */}
      <section id="hero">
        <Hero />
      </section>

      {/* Stats — subtle scale-in from slightly smaller */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.97 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <Stats />
      </motion.div>

      <Section id="expertise">
        <Expertise />
      </Section>

      <Section id="skills">
        <Skills />
      </Section>

      <Section id="experience">
        <Experience />
      </Section>

      <Section id="projects">
        <Projects />
      </Section>

      <Section id="publications">
        <Publications />
      </Section>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.6 }}
      >
        <Footer />
      </motion.div>
    </main>
  );
}
