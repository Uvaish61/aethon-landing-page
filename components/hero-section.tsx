"use client"

import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion"
import { useRef } from "react"
import { useLenis } from "lenis/react"
import { Code2, Search, Paintbrush2, Rocket } from "lucide-react"

const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 }

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
}

const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.3 },
  },
}

const deliveryPhases = [
  { name: "Discovery", icon: Search, status: "done" as const },
  { name: "Design",    icon: Paintbrush2, status: "done" as const },
  { name: "Build",     icon: Code2, status: "active" as const },
  { name: "Ship",      icon: Rocket, status: "upcoming" as const },
]

export function HeroSection() {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const lenis = useLenis()

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })

  const y       = useSpring(useTransform(scrollYProgress, [0, 1], [0, 200]),    springConfig)
  const textX1  = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]),   springConfig)
  const textX2  = useSpring(useTransform(scrollYProgress, [0, 1], [0, 100]),    springConfig)
  const scale   = useSpring(useTransform(scrollYProgress, [0, 0.5], [1, 0.9]),  springConfig)
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.8], [1, 0]),    springConfig)

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (!el) return
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -100 })
    else el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#AFFF00]/5 to-white" />

      {/* Ambient blobs */}
      <motion.div
        className="absolute top-20 left-10 w-24 h-24 rounded-full bg-[#AFFF00]/20 blur-3xl pointer-events-none"
        animate={shouldReduceMotion ? {} : { x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-[#AFFF00]/10 blur-3xl pointer-events-none"
        animate={shouldReduceMotion ? {} : { x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left column ── */}
          <motion.div style={{ opacity }} className="space-y-5">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 bg-[#121212] text-white px-3 py-1.5 rounded-full text-xs font-mono tracking-wider"
            >
              <motion.span
                className="w-2 h-2 bg-[#AFFF00] rounded-full"
                animate={shouldReduceMotion ? {} : { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              FOUNDER-LED DIGITAL DELIVERY
            </motion.div>

            <div className="space-y-1 overflow-hidden">
              <motion.h1 style={{ x: textX1 }} className="text-5xl md:text-7xl font-black tracking-tighter text-[#121212] leading-[0.9]">
                <motion.span variants={fadeUpVariants} initial="hidden" animate="visible" custom={1} className="inline-block">
                  BUILD YOUR
                </motion.span>
              </motion.h1>
              <motion.h1 style={{ x: textX2 }} className="text-5xl md:text-7xl font-black tracking-tighter text-[#121212] leading-[0.9]">
                <motion.span variants={fadeUpVariants} initial="hidden" animate="visible" custom={2} className="inline-block text-[#AFFF00]">
                  NEXT PRODUCT
                </motion.span>
              </motion.h1>
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={3}
                className="text-lg md:text-xl font-mono text-[#121212]/60 tracking-tight pt-2 max-w-md"
              >
                Websites, iOS &amp; Android apps, and ongoing support — one founder-led team from discovery to launch.
              </motion.p>
            </div>

            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={4}
              className="text-sm md:text-base text-[#121212]/70 max-w-lg"
            >
              We turn product ideas into clear, fast, dependable digital experiences — and stay with you long after launch.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={fadeUpVariants} initial="hidden" animate="visible" custom={5} className="flex flex-wrap gap-3 pt-2">
              <motion.button
                onClick={() => scrollTo("#contact")}
                className="bg-[#AFFF00] text-[#121212] px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                  whileHover={{ x: "200%" }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10">Book a Free Consultation</span>
                <motion.svg
                  className="w-4 h-4 relative z-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.button>

              <motion.button
                onClick={() => scrollTo("#services")}
                className="border-2 border-[#121212] text-[#121212] px-6 py-3 rounded-full font-bold text-sm tracking-wide relative overflow-hidden"
                whileHover={{ scale: 1.02, backgroundColor: "#121212", color: "#fff" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                View Services
              </motion.button>
            </motion.div>

            {/* Benefit chips */}
            <motion.div variants={fadeUpVariants} initial="hidden" animate="visible" custom={6} className="flex flex-wrap gap-4 pt-2">
              {["Website Design", "Mobile Apps", "Maintenance & Updates", "UI/UX Strategy"].map((label, i) => (
                <motion.div
                  key={label}
                  className="flex items-center gap-2 text-xs font-mono text-[#121212]/60"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <div className="w-1.5 h-1.5 bg-[#AFFF00] rounded-full" />
                  {label}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column — delivery roadmap card ── */}
          <motion.div style={{ y, scale }} className="relative flex justify-center">
            <motion.div variants={scaleInVariants} initial="hidden" animate="visible" className="relative w-full max-w-md">
              {/* Glow halo */}
              <motion.div
                className="absolute inset-0 bg-[#84cc16]/25 blur-[80px] rounded-full scale-75 pointer-events-none"
                animate={shouldReduceMotion ? {} : { scale: [0.75, 0.88, 0.75], opacity: [0.25, 0.45, 0.25] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="relative z-10 rounded-[2rem] border-2 border-[#121212]/10 bg-white/95 shadow-2xl backdrop-blur-xl p-6 md:p-8"
                animate={shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [0, 1, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[10px] font-mono text-[#121212]/45 uppercase tracking-[0.3em]">Delivery roadmap</p>
                    <h3 className="text-xl font-black text-[#121212] tracking-tight mt-0.5">From idea to launch</h3>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-[#AFFF00] flex items-center justify-center shrink-0">
                    <Rocket className="w-5 h-5 text-[#121212]" />
                  </div>
                </div>

                {/* Phase timeline */}
                <div className="space-y-3">
                  {deliveryPhases.map((phase, i) => (
                    <div key={phase.name} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        phase.status === "done"     ? "bg-[#AFFF00]" :
                        phase.status === "active"   ? "bg-[#121212]" :
                                                      "bg-[#121212]/8"
                      }`}>
                        <phase.icon className={`w-4 h-4 ${
                          phase.status === "done"   ? "text-[#121212]" :
                          phase.status === "active" ? "text-[#AFFF00]" :
                                                      "text-[#121212]/25"
                        }`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-bold ${phase.status === "upcoming" ? "text-[#121212]/30" : "text-[#121212]"}`}>
                            {phase.name}
                          </span>
                          <span className={`text-[10px] font-mono ${
                            phase.status === "done"   ? "text-[#84cc16]" :
                            phase.status === "active" ? "text-[#f59e0b]" :
                                                        "text-[#121212]/25"
                          }`}>
                            {phase.status === "done" ? "✓ Done" : phase.status === "active" ? "⚡ Active" : "Queued"}
                          </span>
                        </div>
                        <div className="h-1.5 bg-[#121212]/8 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-[#AFFF00]"
                            initial={{ width: "0%" }}
                            animate={{ width: phase.status === "done" ? "100%" : phase.status === "active" ? "65%" : "0%" }}
                            transition={{ duration: 1.2, delay: 0.8 + i * 0.15, ease: [0.25, 0.4, 0.25, 1] }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-[#121212]/10">
                  {[["30+", "Yrs exp."], ["Weeks", "not months"], ["1", "Partner"]].map(([val, label]) => (
                    <div key={label} className="text-center">
                      <div className="text-base font-black text-[#121212] leading-tight">{val}</div>
                      <div className="text-[10px] font-mono text-[#121212]/45 mt-0.5 leading-tight">{label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-5 h-8 border-2 border-[#121212]/30 rounded-full flex justify-center pt-1.5">
              <motion.div
                className="w-1 h-2 bg-[#121212]/30 rounded-full"
                animate={shouldReduceMotion ? {} : { y: [0, 6, 0], opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
