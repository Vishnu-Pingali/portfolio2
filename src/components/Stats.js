"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "40%",
    label: "Latency Reduction",
    desc: "Via deep learning pruning and quantization across deployed models.",
  },
  {
    value: "30%",
    label: "Conflict Resolution",
    desc: "Optimized live airspace routes using reinforcement learning engines.",
  },
  {
    value: "99.2%",
    label: "Production Uptime",
    desc: "Deployed and scaled real-time analytics models on GCP.",
  },
];

export default function Stats() {
  return (
    <div className="w-full px-6 md:px-12 lg:px-20 border-y border-white/[0.07]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className={`py-12 md:py-16 flex flex-col gap-3 group ${
                i < stats.length - 1 ? "md:border-r border-white/[0.07] md:pr-12 lg:pr-16" : ""
              } ${i > 0 ? "md:pl-12 lg:pl-16" : ""} ${
                i > 0 ? "border-t md:border-t-0 border-white/[0.07]" : ""
              }`}
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }}
                className="font-display font-black text-5xl md:text-6xl lg:text-7xl text-[#f0efe9] leading-none tracking-tight group-hover:text-[#c8b89a] transition-colors duration-500"
              >
                {stat.value}
              </motion.p>
              <div>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-[#c8b89a] mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-[#888884] leading-relaxed max-w-xs">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
