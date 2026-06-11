"use client"

import type React from "react"
import { motion, AnimatePresence, useSpring } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Globe, Smartphone, Wrench, Paintbrush2 } from "lucide-react"

const services = [
  {
    id: 1,
    name: "Website Design",
    tagline: "Clear, fast, conversion-ready",
    description: "Modern company websites, landing pages, and product sites built for trust and speed.",
    icon: Globe,
    bgColor: "from-[#84cc16]/20 via-[#84cc16]/10 to-transparent",
    accentColor: "#84cc16",
    bullets: ["Responsive layouts", "SEO-friendly structure", "High-converting content"],
  },
  {
    id: 2,
    name: "Mobile Apps",
    tagline: "iOS and Android delivery",
    description: "Native and cross-platform mobile apps designed around real user workflows.",
    icon: Smartphone,
    bgColor: "from-[#f59e0b]/20 via-[#f59e0b]/10 to-transparent",
    accentColor: "#f59e0b",
    bullets: ["App architecture", "Release support", "Store readiness"],
  },
  {
    id: 3,
    name: "Maintenance",
    tagline: "Updates without disruption",
    description: "Bug fixes, performance tuning, dependency updates, and ongoing site care.",
    icon: Wrench,
    bgColor: "from-[#AFFF00]/20 via-[#AFFF00]/5 to-transparent",
    accentColor: "#AFFF00",
    bullets: ["Monthly support", "Feature updates", "Issue resolution"],
  },
  {
    id: 4,
    name: "UI/UX Strategy",
    tagline: "Founder-level product thinking",
    description: "Research, flows, wireframes, and interface design that align business and user goals.",
    icon: Paintbrush2,
    bgColor: "from-[#38bdf8]/20 via-[#38bdf8]/5 to-transparent",
    accentColor: "#38bdf8",
    bullets: ["Discovery workshops", "User journeys", "Design systems"],
  },
]

/** Service-specific illustration shown in the left panel of each card */
function ServiceVisual({ serviceId, accentColor }: { serviceId: number; accentColor: string }) {
  // ── 1. Website Design — browser window mock ──
  if (serviceId === 1) {
    return (
      <div className="absolute inset-0 p-5 flex flex-col gap-2.5">
        {/* Browser chrome */}
        <div className="bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/50" />
          </div>
          <div className="flex-1 bg-white/10 rounded-md h-2.5" />
        </div>
        {/* Page layout mock */}
        <div className="flex-1 bg-white/5 rounded-xl p-4 flex flex-col gap-3">
          {/* Nav bar */}
          <div className="flex items-center justify-between">
            <div className="h-3 w-16 bg-white/25 rounded-md" />
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => <div key={i} className="h-2.5 w-8 bg-white/15 rounded" />)}
            </div>
          </div>
          {/* Hero block */}
          <div className="flex gap-3 flex-1">
            <div className="flex flex-col gap-2 flex-1 justify-center">
              <div className="h-5 rounded-lg" style={{ backgroundColor: `${accentColor}70`, width: "85%" }} />
              <div className="h-4 rounded-lg" style={{ backgroundColor: `${accentColor}40`, width: "65%" }} />
              <div className="h-2.5 bg-white/15 rounded w-full mt-1" />
              <div className="h-2.5 bg-white/10 rounded w-3/4" />
              <div className="h-8 rounded-full mt-3" style={{ backgroundColor: accentColor, width: "46%" }} />
            </div>
            {/* Image placeholder */}
            <div className="w-2/5 bg-white/10 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  // ── 2. Mobile Apps — phone frame ──
  if (serviceId === 2) {
    return (
      <div className="absolute inset-0 flex items-center justify-center py-5">
        <div className="h-full max-h-[220px] w-28 bg-[#181818] rounded-[2rem] border-2 border-white/20 p-3 flex flex-col gap-2 shadow-2xl">
          {/* Notch */}
          <div className="w-8 h-1.5 bg-white/20 rounded-full self-center mb-1" />
          {/* Hero image block */}
          <div
            className="rounded-xl h-20 flex items-end p-3"
            style={{ background: `linear-gradient(135deg, ${accentColor}70, ${accentColor}25)` }}
          >
            <div className="h-2.5 w-12 bg-white/40 rounded" />
          </div>
          {/* Grid tiles */}
          <div className="grid grid-cols-2 gap-1.5 flex-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/10 rounded-xl flex items-center justify-center">
                <div
                  className="w-5 h-5 rounded-lg"
                  style={{ backgroundColor: i === 1 ? `${accentColor}60` : "rgba(255,255,255,0.08)" }}
                />
              </div>
            ))}
          </div>
          {/* CTA button */}
          <div className="h-8 rounded-full" style={{ backgroundColor: `${accentColor}80` }} />
        </div>
      </div>
    )
  }

  // ── 3. Maintenance — terminal ──
  if (serviceId === 3) {
    const lines = [
      { text: "$ aethon run:update",          color: "text-white/50" },
      { text: "✓ deps updated (14 packages)", color: "text-[#84cc16]" },
      { text: "✓ tests passed  142/142",       color: "text-[#84cc16]" },
      { text: "✓ deploy: prod  ── live",       color: "text-[#AFFF00]" },
      { text: "▌",                             color: "text-white/50" },
    ]
    return (
      <div className="absolute inset-0 p-5">
        <div className="h-full bg-black/50 rounded-xl p-4 font-mono text-[11px] flex flex-col gap-1.5">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-400/50" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/50" />
              <div className="w-2 h-2 rounded-full bg-green-400/50" />
            </div>
            <span className="text-white/20 text-[10px]">terminal — aethon</span>
          </div>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className={line.color}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.22, duration: 0.25 }}
            >
              {line.text}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  // ── 4. UI/UX Strategy — wireframe ──
  if (serviceId === 4) {
    return (
      <div className="absolute inset-0 p-5">
        <div className="h-full flex flex-col gap-2.5">
          {/* Top bar */}
          <div className="flex items-center gap-2">
            <div className="h-3 rounded-lg flex-1" style={{ backgroundColor: `${accentColor}50` }} />
            <div className="flex gap-1.5">
              {[1, 2].map((i) => <div key={i} className="w-6 h-3 bg-white/15 rounded" />)}
            </div>
          </div>
          {/* Two-column layout */}
          <div className="flex gap-2.5 flex-1">
            {/* Sidebar nav items */}
            <div className="w-14 flex flex-col gap-1.5">
              {[80, 100, 65, 90, 70].map((w, i) => (
                <div
                  key={i}
                  className="h-4 rounded"
                  style={{ width: `${w}%`, backgroundColor: i === 1 ? `${accentColor}45` : "rgba(255,255,255,0.1)" }}
                />
              ))}
            </div>
            {/* Content panel */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-3 flex flex-col gap-2">
                <div className="h-4 rounded" style={{ backgroundColor: `${accentColor}30`, width: "70%" }} />
                <div className="h-2.5 bg-white/15 rounded w-full" />
                <div className="h-2.5 bg-white/10 rounded w-4/5" />
                <div className="h-2.5 bg-white/10 rounded w-3/5" />
                <div className="h-7 rounded-full mt-auto" style={{ backgroundColor: `${accentColor}55`, width: "50%" }} />
              </div>
              {/* Annotation dots */}
              <div className="flex gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full border" style={{ borderColor: accentColor }} />
                    <div className="w-8 h-1.5 bg-white/10 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.92,
    rotateY: direction > 0 ? 12 : -12,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.92,
    rotateY: direction > 0 ? -12 : 12,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  }),
}

export function FlavorCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [[page, direction], setPage] = useState([0, 0])
  const currentService = services[currentIndex]

  const rotateX = useSpring(0, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    rotateY.set(x * 5)
    rotateX.set(-y * 5)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const paginate = (newDirection: number) => {
    const newIndex = (currentIndex + newDirection + services.length) % services.length
    setCurrentIndex(newIndex)
    setPage([page + newDirection, newDirection])
  }

  return (
    <section id="services" className="relative py-16 bg-white overflow-hidden">
      {/* Dynamic background tint */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${currentService.bgColor}`}
        key={currentService.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#121212]/60 text-xs tracking-widest"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            CORE SERVICES
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-[#121212] tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 80 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              WHAT AETHON{" "}
            </motion.span>
            <motion.span
              className="inline-block"
              style={{ color: currentService.accentColor }}
              initial={{ y: 80 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
            >
              BUILDS
            </motion.span>
          </h2>
          <motion.p
            className="text-sm md:text-base text-[#121212]/60 font-mono mt-3 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            We design, build, and maintain digital products so your team can focus on growth instead of technical overhead.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="flex items-center justify-center gap-6">
            {/* Prev */}
            <motion.button
              onClick={() => paginate(-1)}
              className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#121212] items-center justify-center hover:bg-[#121212] hover:text-white transition-colors shrink-0"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentService.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full max-w-4xl"
                style={{ perspective: 1000 }}
              >
                <motion.div
                  className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#121212]/10 shadow-xl"
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-6 items-center">

                    {/* ── Left: service illustration ── */}
                    <motion.div
                      className="relative aspect-square rounded-3xl border-2 border-[#121212]/10 bg-gradient-to-br from-[#121212] via-[#1f2937] to-[#121212] overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_rgba(175,255,0,0.35),_transparent_55%)]" />
                      <ServiceVisual serviceId={currentService.id} accentColor={currentService.accentColor} />
                    </motion.div>

                    {/* ── Right: details ── */}
                    <div className="space-y-4">
                      <div>
                        <motion.span
                          className="font-mono text-xs tracking-widest"
                          style={{ color: currentService.accentColor }}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          {currentService.tagline}
                        </motion.span>
                        <motion.h3
                          className="text-3xl md:text-4xl font-black text-[#121212] tracking-tighter mt-1"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        >
                          {currentService.name}
                        </motion.h3>
                      </div>

                      <motion.p
                        className="text-sm text-[#121212]/60 font-mono leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        {currentService.description}
                      </motion.p>

                      <motion.div
                        className="flex flex-wrap gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {currentService.bullets.map((badge) => (
                          <span key={badge} className="px-3 py-1 bg-[#121212]/8 rounded-full text-xs font-mono text-[#121212]/70">
                            {badge}
                          </span>
                        ))}
                      </motion.div>

                      <motion.button
                        className="px-6 py-3 rounded-full font-bold text-sm tracking-wide w-full md:w-auto relative overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        style={{ backgroundColor: currentService.accentColor, color: "#121212" }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <motion.span
                          className="absolute inset-0 bg-white/20"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                        <span className="relative z-10">Talk to Aethon</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Next */}
            <motion.button
              onClick={() => paginate(1)}
              className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#121212] items-center justify-center hover:bg-[#121212] hover:text-white transition-colors shrink-0"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Mobile arrows */}
          <div className="flex md:hidden justify-center gap-4 mt-6">
            <motion.button
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full border-2 border-[#121212] flex items-center justify-center"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full border-2 border-[#121212] flex items-center justify-center"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Dot nav */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((service, index) => (
              <motion.button
                key={service.id}
                onClick={() => {
                  const newDirection = index > currentIndex ? 1 : -1
                  setCurrentIndex(index)
                  setPage([index, newDirection])
                }}
                className="h-2 rounded-full"
                style={{ backgroundColor: index === currentIndex ? service.accentColor : "#12121225" }}
                animate={{ width: index === currentIndex ? 28 : 10 }}
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
