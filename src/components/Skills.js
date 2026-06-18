"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "ML / AI", "Frameworks", "Deployment", "Languages"];

const skillsData = [
  { name: "Reinforcement Learning", category: "ML / AI" },
  { name: "Time Series Analysis", category: "ML / AI" },
  { name: "Anomaly Detection", category: "ML / AI" },
  { name: "XGBoost", category: "ML / AI" },
  { name: "Multi-Agent Systems", category: "ML / AI" },
  { name: "Kalman Filtering", category: "ML / AI" },
  { name: "PyTorch", category: "Frameworks" },
  { name: "TensorFlow", category: "Frameworks" },
  { name: "Scikit-learn", category: "Frameworks" },
  { name: "Keras", category: "Frameworks" },
  { name: "FastAPI", category: "Deployment" },
  { name: "GCP (Google Cloud)", category: "Deployment" },
  { name: "REST APIs", category: "Deployment" },
  { name: "Real-Time Inference", category: "Deployment" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "C", category: "Languages" },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[#0d0d0d] border-y border-white/[0.07] relative z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 md:mb-16"
        >
          <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-4">
            Capabilities
          </p>
          <h2 className="font-display font-black text-4xl md:text-5xl text-[#f0efe9] tracking-tight leading-none uppercase">
            Technical Skills
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-white/[0.07]">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`skill-tab-${cat.replace(/\s|\//g, "-").toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className="relative px-4 py-2 text-xs font-semibold tracking-wide rounded-lg transition-all duration-300 focus:outline-none"
              >
                <span
                  className={`relative z-10 transition-colors duration-250 ${isSelected ? "text-[#080808]" : "text-[#888884] hover:text-[#f0efe9]"
                    }`}
                >
                  {cat}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="active-skill-tab"
                    className="absolute inset-0 bg-[#f0efe9] rounded-lg"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-white/[0.06]">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                key={skill.name}
                className="bg-[#0d0d0d] px-5 py-5 md:py-6 flex flex-col gap-1 group hover:bg-[#141414] transition-colors duration-200 cursor-default"
              >
                <span className="text-sm font-semibold text-[#f0efe9] group-hover:text-[#c8b89a] transition-colors duration-300 leading-snug">
                  {skill.name}
                </span>
                <span className="text-[9px] font-bold text-[#444440] tracking-widest uppercase">
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
