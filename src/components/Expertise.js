"use client";

import { motion } from "framer-motion";

const expertises = [
  {
    num: "01",
    title: "Real-Time ML Systems",
    desc: "Designing and deploying production-grade AI pipelines that handle streaming data, with latency optimization and robust state tracking.",
  },
  {
    num: "02",
    title: "Reinforcement Learning",
    desc: "Implementing policy-gradient methods (PPO, DQN) for dynamic route optimization, conflict detection, and complex decision processes.",
  },
  {
    num: "03",
    title: "Low-Latency Inference",
    desc: "Quantizing, pruning, and compiling deep neural networks to accelerate inference (<200ms) for high-frequency control cycles.",
  },
  {
    num: "04",
    title: "Safety-Critical AI",
    desc: "Integrating physical constraints and safety limiters with neural outputs, validating systems under strict reliability thresholds.",
  },
  {
    num: "05",
    title: "Multi-Agent Coordination",
    desc: "Designing swarm and cluster algorithms for safe formation flying, traffic deconfliction, and distributed collaborative navigation.",
  },
  {
    num: "06",
    title: "Control & Estimation",
    desc: "Fusing Model Predictive Control (MPC) and Kalman Filtering with neural architectures to maintain stability in dynamic environments.",
  },
];

export default function Expertise() {
  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 relative z-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-16 md:mb-20 pb-8 border-b border-white/[0.07]"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-4">
              Specialization
            </p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#f0efe9] tracking-tight leading-none uppercase">
              Core
              <br />
              Expertise
            </h2>
          </div>
          <p className="hidden md:block text-sm text-[#888884] max-w-xs text-right leading-relaxed">
            Areas of deep technical focus across AI, control systems, and aerospace applications.
          </p>
        </motion.div>

        {/* Grid of expertise items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-white/[0.07]">
          {expertises.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group py-10 md:py-12 px-0 md:px-8 lg:px-10 flex flex-col gap-5 cursor-default
                ${i % 3 !== 2 ? "lg:border-r border-white/[0.07]" : ""}
                ${i < 3 ? "md:border-b border-white/[0.07]" : ""}
                ${i % 2 === 0 && i % 3 !== 0 ? "md:border-r border-white/[0.07]" : ""}
              `}
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-mono text-[#444440] tracking-widest">
                  {item.num}
                </span>
                <span className="w-0 h-px bg-[#c8b89a] group-hover:w-6 transition-all duration-500 ease-out mt-2" />
              </div>
              <h3 className="font-display font-bold text-lg md:text-xl text-[#f0efe9] tracking-tight leading-snug group-hover:text-[#c8b89a] transition-colors duration-400">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-[#888884] leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
