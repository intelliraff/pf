"use client"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

const FIRST_NAME = "AKHILA SAI"
const LAST_NAME  = "AMBADIPUDI"
const TYPED_SUB  = "AI Engineer  ·  Researcher  ·  Full Stack Developer"

const TAGS = ["B.Tech CSE", "CGPA 9.57", "Rank #3"]

function useTyping(text: string, speed = 70, startDelay = 0) {
  const [display, setDisplay] = useState("")
  useEffect(() => {
    let i = 0
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        i++
        setDisplay(text.slice(0, i))
        if (i >= text.length) clearInterval(iv)
      }, speed)
      return () => clearInterval(iv)
    }, startDelay)
    return () => clearTimeout(t)
  }, [text, speed, startDelay])
  return display
}

function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    const S = 320
    canvas.width = S; canvas.height = S
    let angle = 0

    const drawFrame = () => {
      ctx.clearRect(0, 0, S, S)
      const cx = S / 2, cy = S / 2, R = 130

      const grd = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.2)
      grd.addColorStop(0,   "rgba(0,102,255,0.10)")
      grd.addColorStop(0.7, "rgba(0,245,255,0.04)")
      grd.addColorStop(1,   "transparent")
      ctx.fillStyle = grd
      ctx.fillRect(0, 0, S, S)

      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(0,245,255,0.28)"
      ctx.lineWidth = 1
      ctx.stroke()

      for (let lat = -80; lat <= 80; lat += 20) {
        const y  = cy + R * Math.sin((lat * Math.PI) / 180)
        const rx = R * Math.cos((lat * Math.PI) / 180)
        if (rx < 2) continue
        ctx.beginPath()
        ctx.ellipse(cx, y, rx, rx * 0.18, 0, 0, Math.PI * 2)
        ctx.strokeStyle = "rgba(0,102,255,0.18)"
        ctx.lineWidth = 0.6
        ctx.stroke()
      }

      for (let i = 0; i < 9; i++) {
        const a = (i * Math.PI) / 9 + angle
        ctx.beginPath()
        ctx.ellipse(cx, cy, R * Math.abs(Math.cos(a)), R, Math.PI / 2, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0,102,255,${0.08 + 0.10 * Math.abs(Math.cos(a))})`
        ctx.lineWidth = 0.6
        ctx.stroke()
      }

      const sats = [0.8, 2.3, 4.1, 5.6]
      for (const base of sats) {
        const a = base + angle * 1.8
        const sx = cx + R * 1.25 * Math.cos(a)
        const sy = cy + R * 0.5  * Math.sin(a)
        ctx.beginPath()
        ctx.arc(sx, sy, 3, 0, Math.PI * 2)
        ctx.fillStyle = "#00f5ff"
        ctx.shadowColor = "#00f5ff"
        ctx.shadowBlur  = 8
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(cx + R * 0.6 * Math.cos(a * 0.5), cy + R * 0.3 * Math.sin(a * 0.5))
        ctx.strokeStyle = "rgba(0,245,255,0.18)"
        ctx.lineWidth = 0.7
        ctx.stroke()
      }

      angle += 0.004
    }

    const id = setInterval(drawFrame, 16)
    return () => clearInterval(id)
  }, [])

  return <canvas ref={canvasRef} className="w-64 h-64 md:w-80 md:h-80" aria-hidden="true" />
}

/** Chromatic-aberration effect applied on hover via CSS variables */
function NameDisplay({ text }: { text: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative inline-block cursor-default select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Base layer */}
      <h1
        className="font-display font-extrabold tracking-tight leading-none"
        style={{
          fontSize: "clamp(3.2rem, 9vw, 7.5rem)",
          color: "#e8f4ff",
          letterSpacing: "-0.01em",
        }}
      >
        {text}
      </h1>

      {/* Holographic shine overlay */}
      <span
        className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden holo-shine"
        aria-hidden="true"
      />

      {/* Chromatic aberration layers — only on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 font-display font-extrabold tracking-tight leading-none pointer-events-none transition-opacity duration-150"
        style={{
          fontSize: "clamp(3.2rem, 9vw, 7.5rem)",
          color: "#00f5ff",
          letterSpacing: "-0.01em",
          transform: hovered ? "translate(-3px, 0)" : "translate(0,0)",
          opacity: hovered ? 0.45 : 0,
          mixBlendMode: "screen",
          transition: "transform 0.12s ease, opacity 0.15s ease",
        }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 font-display font-extrabold tracking-tight leading-none pointer-events-none"
        style={{
          fontSize: "clamp(3.2rem, 9vw, 7.5rem)",
          color: "#ff00c8",
          letterSpacing: "-0.01em",
          transform: hovered ? "translate(3px, 0)" : "translate(0,0)",
          opacity: hovered ? 0.35 : 0,
          mixBlendMode: "screen",
          transition: "transform 0.12s ease, opacity 0.15s ease",
        }}
      >
        {text}
      </span>
    </div>
  )
}

/** Magnetic CTA button — moves toward cursor on hover */
function MagneticButton({
  href,
  label,
  variant,
}: {
  href: string
  label: string
  variant: "cyan" | "purple"
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - rect.left - rect.width  / 2) * 0.3
    const dy = (e.clientY - rect.top  - rect.height / 2) * 0.3
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`
  }
  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`btn-capsule btn-capsule-${variant}`}
      style={{ transition: "transform 0.18s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s ease, background 0.3s ease" }}
    >
      {label}
    </a>
  )
}

export default function HeroSection() {
  const sub     = useTyping(TYPED_SUB, 38, 900)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth  - 0.5) * 18,
        y: (e.clientY / window.innerHeight - 0.5) * 18,
      })
    }
    window.addEventListener("mousemove", fn)
    return () => window.removeEventListener("mousemove", fn)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden cyber-grid"
    >
      {/* Ambient light blobs — softer, no harsh gradients */}
      <div
        className="absolute top-1/3 left-1/5 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,102,255,0.07) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(180,0,255,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div
        className="relative z-10 flex flex-col-reverse md:flex-row items-center gap-16 max-w-6xl mx-auto px-6 pt-24 w-full"
        style={{
          transform: `translate(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px)`,
          transition: "transform 0.18s ease-out",
        }}
      >
        {/* ── Text column ── */}
        <div className="flex-1 text-center md:text-left">

          {/* Eyebrow label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="font-mono text-[0.65rem] tracking-[0.25em] text-cyan/70 mb-6 uppercase"
          >
            ▸ Neural OS · AI Research Interface
          </motion.p>

          {/* AKHILA SAI — massive, holographic, chromatic-aberration hover */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1"
          >
            <NameDisplay text={FIRST_NAME} />
          </motion.div>

          {/* AMBADIPUDI — slightly smaller, elegant cyan tint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <p
              className="font-display font-semibold tracking-[0.18em] leading-none"
              style={{
                fontSize: "clamp(1.1rem, 3vw, 2.1rem)",
                color: "rgba(0,245,255,0.7)",
                letterSpacing: "0.18em",
              }}
            >
              {LAST_NAME}
            </p>
          </motion.div>

          {/* Divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
            className="origin-left mb-6 hidden md:block"
            style={{ height: "1px", width: "160px", background: "linear-gradient(90deg, rgba(0,245,255,0.5), transparent)" }}
          />

          {/* Subtitle typewriter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-sans text-sm md:text-base text-muted-foreground tracking-wide leading-relaxed mb-8"
            style={{ fontWeight: 300, letterSpacing: "0.04em" }}
          >
            {sub}
            {sub.length < TYPED_SUB.length && (
              <span className="blink text-cyan ml-0.5">|</span>
            )}
          </motion.p>

          {/* Tags — only 3 clean ones */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="flex flex-wrap gap-2 justify-center md:justify-start mb-10"
          >
            {TAGS.map(tag => (
              <span
                key={tag}
                className="font-mono text-[0.65rem] px-3.5 py-1.5 rounded-full tracking-widest uppercase"
                style={{
                  background: "rgba(0,245,255,0.05)",
                  border: "1px solid rgba(0,245,255,0.22)",
                  color: "rgba(0,245,255,0.8)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons — glassmorphism capsules with magnetic hover */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0 }}
            className="flex gap-4 flex-wrap justify-center md:justify-start"
          >
            <MagneticButton href="#projects"  label="View Projects"   variant="cyan"   />
            <MagneticButton href="#contact"   label="Establish Link"  variant="purple" />
          </motion.div>
        </div>

        {/* ── Globe column ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center float shrink-0"
          style={{
            transform: `translate(${mousePos.x * -0.45}px, ${mousePos.y * -0.45}px)`,
            transition: "transform 0.22s ease-out",
          }}
        >
          <div className="absolute w-72 h-72 md:w-96 md:h-96 border border-cyan/10 rounded-full slow-spin pointer-events-none" />
          <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] border border-purple/8 rounded-full slow-spin-rev pointer-events-none" />
          <div className="absolute w-60 h-60 border border-cyan/12 rounded-full ping-neon pointer-events-none" />

          <GlobeCanvas />

          <div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              background: "rgba(0,20,40,0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(0,255,136,0.25)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green neon-pulse" />
            <span className="font-mono text-[0.6rem] text-green tracking-widest uppercase">Systems Online</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[0.6rem] text-muted-foreground/50 tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-cyan/40 to-transparent" />
      </motion.div>
    </section>
  )
}
