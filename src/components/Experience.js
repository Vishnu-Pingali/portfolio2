"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "ML Research Intern – Urban Air Mobility",
    company: "Airports Authority of India (Hindon Airport)",
    period: "Jan 2026 – Present",
    bullets: [
      "Developed real-time RL-based flight optimization system that reduced airspace conflicts by 30%.",
      "Engineered low-latency (<200ms) safety alert system for live conflict detection and resolution.",
      "Built demand forecasting models achieving 85% precision to enable proactive capacity planning.",
    ],
  },
  {
    role: "AI/ML Research Intern",
    company: "Defence Electronics Research Laboratory (DLRL), DRDO",
    period: "Jan 2026 – April 2026",
    bullets: [
      "Built real-time AI guidance and navigation system integrating estimation, planning, and control for autonomous aerospace applications.",
      "Delivered 5m trajectory accuracy in simulation while enforcing strict safety and resource constraints.",
      "Engineered RL and optimization models to handle dynamic environmental uncertainties.",
      "Designed multi-agent coordination strategies for safe formation flying in congested environments.",
      "Deployed and validated models in real-time/simulated production environments.",
    ],
  },
  {
    role: "ML Research Intern – Semiconductor Modeling",
    company: "NIT Silchar (DST-INSPIRE Project)",
    period: "May – Jul 2025",
    bullets: [
      "Engineered 12+ physics-informed features from device simulations, improving multi-output regression accuracy by 23% (RMSE 0.18 → 0.13).",
      "Benchmarked XGBoost and neural networks for reliability prediction, delivering key insights for national project deliverables.",
    ],
  },
  {
    role: "ML Engineer – Production Deployment",
    company: "Next24Tech Solutions",
    period: "Jul – Sep 2024",
    bullets: [
      "Optimized deep learning models through pruning and quantization, cutting inference latency by 40% with <0.5% accuracy loss.",
      "Deployed 3 models on GCP at 99.2% uptime.",
      "Built scalable preprocessing pipelines handling 100K+ records daily for real-time business analytics APIs.",
    ],
  },
  {
    role: "Computer Vision Engineer (Intern)",
    company: "Pantech Solutions",
    period: "May – Jun 2024",
    bullets: [
      "Fine-tuned YOLO v5 and Faster R-CNN models across 20+ configurations, achieving 91% classification accuracy and 25% latency reduction before RESTful API deployment.",
    ],
  },
];

export default function Experience() {
  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 relative z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-16 md:mb-20 pb-8 border-b border-white/[0.07]"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-4">
              Timeline
            </p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#f0efe9] tracking-tight leading-none uppercase">
              Experience
            </h2>
          </div>
          <span className="hidden md:block text-xs text-[#888884] font-mono">
            {experiences.length} roles
          </span>
        </motion.div>

        {/* Experience list */}
        <div className="flex flex-col">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group border-b border-white/[0.07] py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 hover:bg-white/[0.015] transition-colors duration-300 -mx-6 md:-mx-12 lg:-mx-20 px-6 md:px-12 lg:px-20"
            >
              {/* Index + Period */}
              <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start md:gap-2">
                <span className="text-[11px] font-mono text-[#444440] tracking-widest">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[11px] text-[#888884] font-medium">{exp.period}</span>
              </div>

              {/* Role & Company */}
              <div className="md:col-span-4">
                <h3 className="font-display font-bold text-lg md:text-xl text-[#f0efe9] leading-snug mb-2 group-hover:text-[#c8b89a] transition-colors duration-300">
                  {exp.role}
                </h3>
                <p className="text-xs text-[#888884] font-medium">{exp.company}</p>
              </div>

              {/* Bullet points */}
              <div className="md:col-span-5">
                <ul className="space-y-2.5">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-[#888884] leading-relaxed font-light">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#c8b89a]/50 shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
