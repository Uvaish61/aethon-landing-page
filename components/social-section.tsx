"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const outcomes = [
  { title: "Retail Website Refresh",   impact: "42% higher lead conversion",    note: "Modern landing page and CTA flow" },
  { title: "Education Platform",        impact: "Mobile-first student portal",    note: "Simple UX for recurring use" },
  { title: "Internal Admin Tool",       impact: "Ops time reduced by 30%",        note: "Custom dashboards and controls" },
  { title: "Service App",               impact: "Faster booking & notifications", note: "iOS and Android release support" },
  { title: "Maintenance Retainer",      impact: "Zero-downtime monthly updates",  note: "Bug fixes and version upgrades" },
  { title: "Founder MVP",               impact: "Launch in weeks, not months",    note: "Focused scope and fast iteration" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
}

export function SocialSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="work" className="relative py-16 bg-[#121212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#AFFF00] text-xs tracking-widest inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            SELECTED OUTCOMES
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
            >
              AETHON{" "}
            </motion.span>
            <motion.span
              className="text-[#AFFF00] inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.3 }}
            >
              WORK
            </motion.span>
          </h2>
        </motion.div>

        {/* 3-column readable grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {outcomes.map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{
                y: -4,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10 bg-white/5 p-6"
            >
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#AFFF00]/8 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-[1px] bg-[#AFFF00]/60" />
              </motion.div>

              <div className="relative z-10">
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#AFFF00] shrink-0 mt-0.5" />
                  <span className="text-[10px] font-mono tracking-[0.25em] text-white/30">0{index + 1}</span>
                </div>

                {/* Content */}
                <h3 className="text-base font-bold text-white leading-snug mb-2">{item.title}</h3>
                <p className="text-sm text-white/55 font-mono leading-relaxed mb-4">{item.note}</p>
                <p className="text-sm text-[#AFFF00] font-bold">{item.impact}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="#contact"
            className="flex items-center gap-2 bg-[#AFFF00] text-[#121212] px-6 py-3 rounded-full font-bold text-sm tracking-wide relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.6 }}
            />
            <ArrowRight className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Discuss your project</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
