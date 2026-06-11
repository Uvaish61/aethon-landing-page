"use client"

import { motion, useInView } from "framer-motion"
import { useState, useRef } from "react"
import Link from "next/link"
import { Linkedin, Github, ArrowUpRight } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 15 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: "-100px" })

  const handleSubmit = () => {
    if (!email || !email.includes("@")) return
    setIsSubmitting(true)
    // Open mailto in the same window — native, zero-dependency contact path
    window.location.href = `mailto:hello@aethon.dev?subject=Project%20Enquiry&body=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project.%0A%0AReply%20to%3A%20${encodeURIComponent(email)}`
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setEmail("")
    }, 600)
  }

  const footerLinks = [
    { title: "Services",     links: ["Website Design", "Mobile Apps", "Maintenance", "UI/UX"] },
    { title: "Quick Links",  links: ["Home", "Services", "Solutions", "Process"] },
    { title: "Company",      links: ["About", "Work", "Blog", "Contact"] },
    { title: "Legal",        links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
  ]

  return (
    <footer ref={footerRef} id="contact" className="relative bg-[#121212] pt-16 pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Big CTA heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              READY TO
            </motion.span>
            <motion.span
              className="block text-[#AFFF00]"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
            >
              TALK TO AETHON?
            </motion.span>
          </h2>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto mb-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="text-center py-6 px-4 rounded-2xl border border-[#AFFF00]/30 bg-[#AFFF00]/8"
            >
              <div className="w-10 h-10 rounded-full bg-[#AFFF00] flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-[#121212]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-white font-bold">Your email client is open.</p>
              <p className="text-white/50 font-mono text-xs mt-1">Send the pre-filled message and we'll reply within one business day.</p>
            </motion.div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.div className="flex-1 relative">
                  <motion.input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border-2 border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/35 font-mono text-sm focus:outline-none focus:border-[#AFFF00] transition-all duration-300"
                  />
                  <motion.div
                    className="absolute inset-0 rounded-xl pointer-events-none"
                    animate={email.length > 0 ? { boxShadow: "0 0 20px rgba(175,255,0,0.15)" } : { boxShadow: "none" }}
                  />
                </motion.div>
                <motion.button
                  className="bg-[#AFFF00] text-[#121212] px-6 py-3 rounded-xl font-bold text-sm tracking-wide whitespace-nowrap relative overflow-hidden disabled:opacity-50"
                  disabled={!email || !email.includes("@")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  onClick={handleSubmit}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.span
                    className="relative z-10"
                    animate={isSubmitting ? { opacity: [1, 0.5, 1] } : {}}
                    transition={{ duration: 0.5, repeat: isSubmitting ? Infinity : 0 }}
                  >
                    {isSubmitting ? "Opening…" : "Send a Message"}
                  </motion.span>
                </motion.button>
              </div>
              <motion.p
                className="text-white/35 font-mono text-xs mt-2 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Drop your email — we'll open a pre-filled message, no spam.
              </motion.p>
            </>
          )}
        </motion.div>

        {/* Tagline */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-white/55 font-mono text-xs max-w-xl mx-auto leading-relaxed">
            Aethon Software Solutions is a founder-led digital partner for websites, mobile apps, and ongoing product maintenance. We care about clarity, speed, and dependable delivery.
          </p>
        </motion.div>

        {/* Link columns */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white/10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {footerLinks.map((section) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h4 className="font-bold text-white text-sm mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((item) => (
                  <li key={item}>
                    <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                      <Link href="#" className="text-white/55 hover:text-[#AFFF00] font-mono text-xs transition-colors inline-block">
                        {item}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/10 gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="text-xl font-black">
              <span className="text-white">Aeth</span>
              <span className="text-[#AFFF00]">on</span>
            </span>
          </motion.div>

          <p className="text-white/35 font-mono text-xs">© 2026 Aethon Software Solutions. All rights reserved.</p>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/45 hover:text-[#AFFF00] hover:border-[#AFFF00]/40 transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Linkedin className="w-3.5 h-3.5" />
            </motion.a>
            <motion.a
              href="#"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/45 hover:text-[#AFFF00] hover:border-[#AFFF00]/40 transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Github className="w-3.5 h-3.5" />
            </motion.a>
            <motion.p
              className="text-white/25 font-mono text-xs cursor-default ml-1"
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
              animate={isHovering
                ? { rotate: [0, -5, 5, -5, 5, 0], scale: [1, 1.1, 1], color: "#AFFF00" }
                : { rotate: 0, scale: 1, color: "rgba(255,255,255,0.25)" }
              }
              transition={{ duration: 0.5 }}
            >
              built for growth
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Watermark */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[15rem] md:text-[30rem] font-black text-white/[0.018] pointer-events-none select-none leading-none"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Aethon
      </motion.div>
    </footer>
  )
}
