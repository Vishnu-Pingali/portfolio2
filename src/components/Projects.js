"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";

const ProjectCanvas = dynamic(() => import("./ProjectCanvas"), { ssr: false });

const projects = [
  {
    index: "01",
    title: "Hybrid AI GNC System for Autonomous Spacecraft",
    category: "Aerospace · RL · Control",
    problem: "Enable safe, fuel-efficient autonomous navigation in dynamic LEO with collision and resource constraints.",
    approach: "Fused PPO reinforcement learning, physics-informed neural network (PINN) disturbance modeling, and Model Predictive Control (MPC) for real-time control.",
    result: "5m position accuracy over 1,000 steps, collision probability <1×10⁻⁶⁰, and 93.8 m/s²∙s fuel consumption across 20 Monte Carlo trials.",
    tech: ["PyTorch", "PPO (RL)", "PINN", "MPC", "Space GNC"],
    simType: "orbit",
  },
  {
    index: "02",
    title: "Real-Time Air Traffic Conflict Resolution",
    category: "Aviation · RL · Safety",
    problem: "Detect and resolve airspace conflicts in live operations with high safety and low false-positive requirements.",
    approach: "Built Hex-4D voxelization grid + PPO RL engine fused with physics-based kinematic constraints and ML trajectory prediction.",
    result: ">95% safe separation rate, <8% false positives, and 3–5 minute lookahead window with <200ms inference latency.",
    tech: ["Reinforcement Learning", "Hex-4D Grid", "FastAPI", "Kinematics"],
    simType: "radar",
  },
  {
    index: "03",
    title: "RNAV Navigation System with RL (DME/DME)",
    category: "Aviation · Navigation · Real-Time",
    problem: "Enable reliable real-time navigation in aviation using dynamic DME station selection under performance constraints.",
    approach: "Deployed PPO reinforcement learning agent for dynamic Distance Measuring Equipment station selection with real-time updates.",
    result: "Achieved 97% RNP 0.3 compliance at 10 Hz update rate with <15ms latency per cycle; engineered TSE monitoring and explainability GUI.",
    tech: ["PPO", "DME / DME", "TSE Monitoring", "Real-Time PyTorch", "GUI"],
    simType: "signal",
  },
];

export default function Projects() {
  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[#0d0d0d] border-y border-white/[0.07] relative z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-20 pb-8 border-b border-white/[0.07] gap-6"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-4">
              Portfolio
            </p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#f0efe9] tracking-tight leading-none uppercase">
              Selected
              <br />
              Projects
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[#888884] md:text-right leading-relaxed">
            Solving high-stakes flight coordination, obstacle avoidance, and signal optimization using robust AI.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="flex flex-col">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group border-b border-white/[0.07] py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 hover:bg-white/[0.02] transition-colors duration-400 -mx-6 md:-mx-12 lg:-mx-20 px-6 md:px-12 lg:px-20 cursor-default"
            >
              {/* Visual + Index */}
              <div className="md:col-span-2 flex md:flex-col justify-between md:justify-start gap-4">
                <span className="text-[11px] font-mono text-[#444440] tracking-widest self-start">
                  {project.index}
                </span>
                <div className="w-24 h-24 md:w-full md:h-28 lg:h-32 shrink-0 md:mt-4 rounded-lg overflow-hidden border border-white/[0.05] bg-black/40 relative">
                  <ProjectCanvas type={project.simType} />
                </div>
              </div>

              {/* Title + Category */}
              <div className="md:col-span-4 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-medium tracking-widest uppercase text-[#c8b89a] mb-3">
                    {project.category}
                  </p>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-[#f0efe9] leading-tight tracking-tight group-hover:text-[#c8b89a] transition-colors duration-400">
                    {project.title}
                  </h3>
                </div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-6">
                  {project.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.07] text-[10px] text-[#888884] font-medium tracking-wide"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="md:col-span-5 flex flex-col gap-5 md:pl-8 md:border-l border-white/[0.07]">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#444440] block mb-1.5">
                    The Problem
                  </span>
                  <p className="text-xs md:text-sm text-[#888884] leading-relaxed font-light">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#444440] block mb-1.5">
                    The Approach
                  </span>
                  <p className="text-xs md:text-sm text-[#888884] leading-relaxed font-light">
                    {project.approach}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#c8b89a] block mb-1.5">
                    The Outcome
                  </span>
                  <p className="text-xs md:text-sm text-[#f0efe9] leading-relaxed font-medium">
                    {project.result}
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="md:col-span-1 hidden md:flex items-start justify-end">
                <div className="text-[#444440] group-hover:text-[#c8b89a] transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
