"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, Phone, MapPin, Check, AlertCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "vishnu.pingali122@gmail.com",
    href: "mailto:vishnu.pingali122@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94944 65681",
    href: "tel:+919494465681",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[#0d0d0d] border-t border-white/[0.07] relative z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20 pb-8 border-b border-white/[0.07]"
        >
          <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c8b89a] mb-4">
            Connection
          </p>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#f0efe9] tracking-tight leading-none uppercase">
            Get In Touch
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex flex-col gap-8"
          >
            <p className="text-sm text-[#888884] leading-relaxed font-light">
              Open to ML research roles, engineering positions, and collaborative research projects in autonomous systems, aerospace AI, and real-time control.
            </p>

            <div className="flex flex-col gap-6 mt-2">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="mt-0.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[#888884] group-hover:border-white/[0.12] group-hover:text-[#c8b89a] transition-all duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest uppercase text-[#444440] mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm text-[#f0efe9] hover:text-[#c8b89a] transition-colors duration-200 font-medium">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-[#f0efe9] font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-8"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                  { id: "email", label: "Your Email", type: "email", placeholder: "john@example.com" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id} className="flex flex-col gap-1.5">
                    <label htmlFor={id} className="text-[10px] font-bold tracking-widest uppercase text-[#888884]">
                      {label}
                    </label>
                    <input
                      type={type}
                      id={id}
                      name={id}
                      value={formData[id]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-[#f0efe9] placeholder-[#444440] focus:outline-none transition-all duration-300 ${
                        errors[id]
                          ? "border-red-500/50 focus:border-red-500"
                          : "border-white/[0.08] focus:border-[#c8b89a]/50 focus:bg-white/[0.06]"
                      }`}
                    />
                    {errors[id] && (
                      <span className="text-[10px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors[id]}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-[10px] font-bold tracking-widest uppercase text-[#888884]">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about ML project collaboration"
                  className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-[#f0efe9] placeholder-[#444440] focus:outline-none transition-all duration-300 ${
                    errors.subject
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/[0.08] focus:border-[#c8b89a]/50 focus:bg-white/[0.06]"
                  }`}
                />
                {errors.subject && (
                  <span className="text-[10px] text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] font-bold tracking-widest uppercase text-[#888884]">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Provide project details or research inquiry..."
                  className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-[#f0efe9] placeholder-[#444440] focus:outline-none transition-all duration-300 resize-none ${
                    errors.message
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/[0.08] focus:border-[#c8b89a]/50 focus:bg-white/[0.06]"
                  }`}
                />
                {errors.message && (
                  <span className="text-[10px] text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="contact-submit"
                disabled={isSubmitting}
                className="mt-2 w-full py-4 px-4 font-semibold text-sm rounded-xl bg-[#f0efe9] text-[#080808] hover:bg-[#c8b89a] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#080808] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Send Message
                  </>
                )}
              </button>

              {/* Success overlay */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0d0d0d]/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-4 z-20 border border-white/[0.07]"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/[0.06] flex items-center justify-center">
                      <Check className="w-6 h-6 text-[#a3e6c8]" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-display font-bold text-lg text-[#f0efe9]">Message Sent!</h4>
                      <p className="mt-1 text-xs text-[#888884] max-w-xs leading-relaxed">
                        Thank you for reaching out. Vishnu will get back to you shortly.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
