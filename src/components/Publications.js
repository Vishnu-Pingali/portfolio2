"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, ArrowUpRight } from "lucide-react";

const publications = [
  {
    index: "01",
    title:
      "Hybrid-DAF-AOTL: A Three-Pathway Fusion Framework for Underwater Image Enhancement with Adaptive Tone Learning",
    authors: "V. V. Pingali and S. L. Naidu",
    venue: "IEEE International Conference on Electronic Systems, Computing and Information (ESCI 2026)",
    date: "March 2026",
    status: "Published",
    statusIcon: <CheckCircle className="w-3.5 h-3.5" />,
    statusColor: "text-[#a3e6c8]",
    desc: "First-authored peer-reviewed research proposing a multi-pathway framework fusing adaptive tone correction to restore color balance and visibility in low-light underwater photography.",
    featured: true,
  },
  {
    index: "02",
    title:
      "Forecasting Skin Disease Progression Using Multi-Stage Image Regression and Dual-Input Deep Learning with Attention Mechanisms",
    authors: "V. V. Pingali, et al.",
    venue: "Sadhana Academy Journal (Springer)",
    date: "2026",
    status: "Under Peer Review",
    statusIcon: <Clock className="w-3.5 h-3.5 animate-pulse" />,
    statusColor: "text-[#93c5fd]",
    desc: "Co-designed a dual-input deep network utilizing diagnostic scans and clinical metadata combined with self-attention modules to forecast progressive dermatological healing curves.",
    featured: false,
  },
  {
    index: "03",
    title:
      "International Conference on Global Symposium on Emerging and Communication Technologies (GSEACT 2026)",
    authors: "V. V. Pingali, et al.",
    venue: "GSEACT 2026 Proceedings",
    date: "2026",
    status: "Published",
    statusIcon: <CheckCircle className="w-3.5 h-3.5" />,
    statusColor: "text-[#a3e6c8]",
    desc: "Investigating next-generation communication architectures and dynamic optimization engines using multi-agent model-free reinforcement learning.",
    featured: false,
  },
];

export default function Publications() {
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
              Research
            </p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#f0efe9] tracking-tight leading-none uppercase">
              Publications
            </h2>
          </div>
          <span className="hidden md:block text-xs text-[#888884] font-mono">
            {publications.length} papers
          </span>
        </motion.div>

        {/* Publications List */}
        <div className="flex flex-col">
          {publications.map((pub, idx) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group border-b border-white/[0.07] py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 hover:bg-white/[0.015] transition-colors duration-300 -mx-6 md:-mx-12 lg:-mx-20 px-6 md:px-12 lg:px-20 cursor-default"
            >
              {/* Index */}
              <div className="md:col-span-1">
                <span className="text-[11px] font-mono text-[#444440] tracking-widest">
                  {pub.index}
                </span>
              </div>

              {/* Status + Venue */}
              <div className="md:col-span-3 flex flex-col gap-2">
                <div className={`flex items-center gap-1.5 text-[11px] font-medium ${pub.statusColor}`}>
                  {pub.statusIcon}
                  {pub.status}
                </div>
                <p className="text-[11px] text-[#888884] leading-relaxed">{pub.venue}</p>
                <p className="text-[11px] text-[#444440] font-mono">{pub.date}</p>
              </div>

              {/* Title + Author + Desc */}
              <div className="md:col-span-7 flex flex-col gap-4">
                <h3 className="font-display font-bold text-lg md:text-xl text-[#f0efe9] leading-snug tracking-tight group-hover:text-[#c8b89a] transition-colors duration-300">
                  {pub.title}
                </h3>
                <p className="text-xs font-semibold text-[#888884]">{pub.authors}</p>
                <p className="text-xs md:text-sm text-[#888884] leading-relaxed font-light">
                  {pub.desc}
                </p>
                {pub.featured && (
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#a3e6c8] tracking-wide uppercase mt-1">
                    <span className="w-3 h-px bg-[#a3e6c8]" />
                    IEEE First-Authored · Peer-Reviewed
                  </div>
                )}
              </div>

              {/* Arrow */}
              <div className="md:col-span-1 hidden md:flex items-start justify-end">
                <ArrowUpRight className="w-4 h-4 text-[#444440] group-hover:text-[#c8b89a] transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
