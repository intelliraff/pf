"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const LINKS = [
  { label: "ABOUT",      href: "#about" },
  { label: "SKILLS",     href: "#skills" },
  { label: "PROJECTS",   href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT",    href: "#contact" },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-cyan/20" : ""
      }`}
      role="banner"
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a href="#hero" className="font-display text-lg font-bold tracking-[0.12em] text-cyan select-none" style={{ textShadow: "0 0 12px rgba(0,245,255,0.5)" }}>
          Akhila<span style={{ color: "rgba(180,0,255,0.9)" }}>.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8" role="list">
          {LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-xs tracking-[0.12em] text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                style={{ fontWeight: 400, letterSpacing: "0.1em" }}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan/60 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {[0,1,2].map(i => (
            <span key={i} className={`block w-6 h-px bg-cyan transition-all duration-300 ${
              open && i===0 ? "rotate-45 translate-y-2.5" :
              open && i===1 ? "opacity-0" :
              open && i===2 ? "-rotate-45 -translate-y-2.5" : ""
            }`} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height:0, opacity:0 }}
            animate={{ height:"auto", opacity:1 }}
            exit={{ height:0, opacity:0 }}
            className="md:hidden glass border-t border-cyan/20 overflow-hidden"
          >
            <ul className="flex flex-col p-6 gap-4" role="list">
              {LINKS.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-sans text-sm tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
                  >{l.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
