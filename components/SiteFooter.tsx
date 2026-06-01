"use client"
import { motion } from "framer-motion"

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-cyan-400/10 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto px-6 py-12 flex flex-col items-center gap-6 text-center"
      >
        <p className="font-mono text-xs text-slate-500">
          © 2026 A. Akhila Sai
        </p>
      </motion.div>
    </footer>
  )
}
