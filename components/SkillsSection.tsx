"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { motion, useAnimationFrame, useMotionValue, useSpring } from "framer-motion"

/* ── Skill data ──────────────────────────────────────────── */
type Skill = {
  name: string
  icon: string
  color: string
  size: "lg" | "md" | "sm"
}

const SKILLS_R1: Skill[] = [
  { name: "Python",            icon: "Py",  color: "#00f5ff", size: "lg" },
  { name: "React.js",          icon: "Re",  color: "#61dafb", size: "lg" },
  { name: "AI / ML",           icon: "AI",  color: "#b400ff", size: "lg" },
  { name: "JavaScript",        icon: "JS",  color: "#f7df1e", size: "md" },
  { name: "Tailwind CSS",      icon: "Tw",  color: "#06b6d4", size: "lg" },
  { name: "Deep Learning",     icon: "DL",  color: "#ff00c8", size: "md" },
  { name: "Go",                icon: "Go",  color: "#00add8", size: "sm" },
  { name: "TypeScript",        icon: "TS",  color: "#3178c6", size: "md" },
  { name: "Angular",           icon: "Ng",  color: "#dd0031", size: "sm" },
  { name: "Full Stack Dev",    icon: "FS",  color: "#00ff88", size: "md" },
]

const SKILLS_R2: Skill[] = [
  { name: "Node.js",           icon: "Nj",  color: "#00ff88", size: "lg" },
  { name: "GSAP",              icon: "GS",  color: "#88ce02", size: "lg" },
  { name: "SQL",               icon: "Sq",  color: "#0066ff", size: "lg" },
  { name: "Linux",             icon: "Lx",  color: "#ffcc00", size: "lg" },
  { name: "C++",               icon: "C+",  color: "#00549d", size: "md" },
  { name: "LSTM / GRU",        icon: "RN",  color: "#b400ff", size: "md" },
  { name: "Flask",             icon: "Fl",  color: "#aaaaaa", size: "sm" },
  { name: "Oracle",            icon: "Or",  color: "#f80000", size: "sm" },
  { name: "PHP",               icon: "Ph",  color: "#777bb4", size: "sm" },
  { name: "Data Structures",   icon: "DS",  color: "#00f5ff", size: "md" },
]

const SKILLS_R3: Skill[] = [
  { name: "GNSS Forecasting",  icon: "GN",  color: "#ff6b00", size: "md" },
  { name: "IoT",               icon: "IT",  color: "#00f5ff", size: "md" },
  { name: "Pygame",            icon: "Pg",  color: "#00a651", size: "sm" },
  { name: "RNN",               icon: "RN",  color: "#ff00c8", size: "sm" },
  { name: "PyTorch",           icon: "PT",  color: "#ee4c2c", size: "md" },
  { name: "TensorFlow",        icon: "TF",  color: "#ff6f00", size: "md" },
  { name: "MongoDB",           icon: "Mn",  color: "#00ed64", size: "sm" },
  { name: "Docker",            icon: "Dk",  color: "#2496ed", size: "sm" },
  { name: "Arduino",           icon: "Ar",  color: "#00979d", size: "sm" },
  { name: "Scikit-learn",      icon: "Sk",  color: "#f89939", size: "sm" },
]

/* ── Neural network background ───────────────────────────── */
type Node = { x: number; y: number; vx: number; vy: number }

function NeuralCanvas({ mouseXRef, mouseYRef }: { mouseXRef: React.MutableRefObject<number>; mouseYRef: React.MutableRefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener("resize", resize)

    nodesRef.current = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const nodes = nodesRef.current
      const mx = mouseXRef.current * canvas.width
      const my = mouseYRef.current * canvas.height

      nodes.forEach(n => {
        const dx = n.x - mx, dy = n.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          n.vx += (dx / dist) * 0.12
          n.vy += (dy / dist) * 0.12
        }
        n.vx *= 0.98; n.vy *= 0.98
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > canvas.width)  n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1
        n.x = Math.max(0, Math.min(canvas.width, n.x))
        n.y = Math.max(0, Math.min(canvas.height, n.y))
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 140) {
            const a = (1 - d / 140) * 0.35
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(0,102,255,${a})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      nodes.forEach(n => {
        ctx.beginPath()
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0,245,255,0.5)"
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-50" />
}

/* ── Single skill capsule ────────────────────────────────── */
function SkillCapsule({ skill, glitchActive }: { skill: Skill; glitchActive: boolean }) {
  const [hovered, setHovered] = useState(false)
  const [ripple, setRipple] = useState(false)

  const sizes = {
    lg: { pad: "px-5 py-3", icon: "w-8 h-8 text-sm", text: "text-sm font-bold", ring: 2 },
    md: { pad: "px-4 py-2.5", icon: "w-7 h-7 text-xs", text: "text-xs font-semibold", ring: 1.5 },
    sm: { pad: "px-3 py-2", icon: "w-6 h-6 text-[10px]", text: "text-[11px]", ring: 1 },
  }
  const s = sizes[skill.size]

  const handleHover = () => {
    setHovered(true)
    setRipple(true)
    setTimeout(() => setRipple(false), 700)
  }

  return (
    <motion.div
      onHoverStart={handleHover}
      onHoverEnd={() => setHovered(false)}
      animate={glitchActive && !hovered ? {
        x: [0, -3, 3, -1, 0],
        filter: ["brightness(1)", "brightness(2.5) hue-rotate(90deg)", "brightness(1)"],
      } : {}}
      transition={{ duration: 0.3 }}
      className="relative flex-shrink-0 select-none"
    >
      {/* ripple wave */}
      {ripple && (
        <span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            animation: "ping-neon 0.7s ease-out forwards",
            border: `1.5px solid ${skill.color}`,
            borderRadius: "999px",
          }}
        />
      )}

      {/* card body */}
      <motion.div
        animate={hovered
          ? { scale: 1.18, rotateX: 5, rotateY: -5 }
          : { scale: 1,    rotateX: 0, rotateY: 0 }
        }
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        className={`relative flex items-center gap-2.5 ${s.pad} rounded-full cursor-pointer overflow-hidden`}
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${skill.color}22, ${skill.color}0a, rgba(0,20,50,0.7))`
            : "rgba(0,15,40,0.55)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: `${s.ring}px solid ${hovered ? skill.color : skill.color + "50"}`,
          boxShadow: hovered
            ? `0 0 20px ${skill.color}88, 0 0 50px ${skill.color}33, inset 0 0 20px ${skill.color}11`
            : `0 0 8px ${skill.color}28, inset 0 0 12px ${skill.color}08`,
          transition: "box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease",
        }}
      >
        {/* holographic shimmer overlay */}
        <div
          className="absolute inset-0 pointer-events-none rounded-full"
          style={{
            background: hovered
              ? `linear-gradient(115deg, transparent 20%, ${skill.color}25 50%, transparent 80%)`
              : "transparent",
            transition: "background 0.3s ease",
          }}
        />

        {/* icon badge */}
        <div
          className={`${s.icon} rounded-full flex items-center justify-center font-mono font-bold flex-shrink-0`}
          style={{
            background: `radial-gradient(circle, ${skill.color}30, ${skill.color}10)`,
            border: `1px solid ${skill.color}60`,
            color: skill.color,
            boxShadow: hovered ? `0 0 12px ${skill.color}` : "none",
            textShadow: hovered ? `0 0 8px ${skill.color}` : "none",
          }}
        >
          {skill.icon}
        </div>

        {/* label */}
        <span
          className={`${s.text} font-mono whitespace-nowrap`}
          style={{
            color: hovered ? skill.color : "#c8deff",
            textShadow: hovered ? `0 0 12px ${skill.color}` : "none",
            transition: "color 0.2s ease, text-shadow 0.2s ease",
          }}
        >
          {skill.name}
        </span>

        {/* pulsing dot for "important" skills */}
        {skill.size === "lg" && (
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0 neon-pulse"
            style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
          />
        )}
      </motion.div>
    </motion.div>
  )
}

/* ── Infinite scroll lane ────────────────────────────────── */
function SkillLane({
  skills,
  direction,
  speed,
  paused,
}: {
  skills: Skill[]
  direction: "left" | "right"
  speed: number
  paused: boolean
}) {
  const x = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 60, damping: 30 })
  const dirMult = direction === "left" ? -1 : 1
  const tileWidth = useRef(0)
  const laneRef = useRef<HTMLDivElement>(null)

  // measure one tile width after mount
  useEffect(() => {
    const measure = () => {
      if (laneRef.current) {
        const first = laneRef.current.querySelector(".lane-tile") as HTMLDivElement | null
        if (first) tileWidth.current = first.offsetWidth
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  useAnimationFrame((_, delta) => {
    if (paused) return
    const tw = tileWidth.current || 1
    const step = (speed * delta * dirMult) / 1000
    let next = x.get() + step
    // wrap
    if (direction === "left" && next < -tw) next += tw
    if (direction === "right" && next > 0) next -= tw
    x.set(next)
  })

  // duplicate skills 3× to create seamless loop
  const tripled = [...skills, ...skills, ...skills]

  return (
    <div className="overflow-hidden relative" style={{ maskImage: "linear-gradient(90deg,transparent,black 8%,black 92%,transparent)" }}>
      <motion.div
        ref={laneRef}
        style={{ x: smoothX }}
        className="flex gap-3 py-2 will-change-transform"
      >
        {tripled.map((skill, i) => {
          const key = `${skill.name}-${i}`
          return (
            <div key={key} className="lane-tile">
              <SkillCapsule skill={skill} glitchActive={false} />
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}

/* ── Main section ────────────────────────────────────────── */
export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const mouseXRef = useRef(0.5)
  const mouseYRef = useRef(0.5)
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 })
  const [sectionHovered, setSectionHovered] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    mouseXRef.current = nx
    mouseYRef.current = ny
    setMouseNorm({ x: nx, y: ny })
  }, [])

  // 3-D tilt for the whole lanes block
  const tiltX = (mouseNorm.y - 0.5) * 6
  const tiltY = (mouseNorm.x - 0.5) * -6

  return (
    <section
      id="skills"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setSectionHovered(true)}
      onMouseLeave={() => { setSectionHovered(false); setMouseNorm({ x: 0.5, y: 0.5 }) }}
      className="relative py-28 overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* neural network bg */}
      <div className="absolute inset-0 pointer-events-none">
        <NeuralCanvas mouseXRef={mouseXRef} mouseYRef={mouseYRef} />
      </div>

      {/* moving grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.06) 1px, transparent 1px), linear-gradient(90deg,rgba(0,245,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          animation: "grid-drift 20s linear infinite",
        }}
      />

      {/* ambient glow orbs */}
      <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,#b400ff18,transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,#00f5ff12,transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse,#0066ff0a,transparent 70%)", filter: "blur(40px)" }} />

      {/* section content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">

        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-purple-400 tracking-[0.3em] mb-3 uppercase">
            // Neural Data Stream
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-widest text-white glow-purple">
            SKILL<span className="text-purple-400"> MATRIX</span>
          </h2>
          <div className="mx-auto mt-4 w-32 h-px" style={{ background: "linear-gradient(90deg,transparent,#b400ff,transparent)" }} />
          <p className="font-mono text-xs text-slate-500 tracking-widest mt-4 uppercase">
            [ Hover to interact · Neural streams active ]
          </p>
        </motion.div>

        {/* conveyor lanes */}
        <motion.div
          animate={{
            rotateX: sectionHovered ? tiltX : 0,
            rotateY: sectionHovered ? tiltY : 0,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="space-y-4"
        >
          {/* row 1 → left */}
          <div className="relative">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 font-mono text-[9px] text-cyan-400/40 writing-mode-vertical tracking-widest hidden md:block">
              STREAM-01
            </div>
            <SkillLane skills={SKILLS_R1} direction="left" speed={48} paused={false} />
          </div>

          {/* row 2 → right (faster) */}
          <div className="relative">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 font-mono text-[9px] text-purple-400/40 writing-mode-vertical tracking-widest hidden md:block">
              STREAM-02
            </div>
            <SkillLane skills={SKILLS_R2} direction="right" speed={36} paused={false} />
          </div>

          {/* row 3 → left slow (depth) */}
          <div className="relative" style={{ opacity: 0.72, filter: "blur(0.4px)" }}>
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 font-mono text-[9px] text-blue-400/40 writing-mode-vertical tracking-widest hidden md:block">
              STREAM-03
            </div>
            <SkillLane skills={SKILLS_R3} direction="left" speed={24} paused={false} />
          </div>
        </motion.div>

        {/* bottom status bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { label: "Languages",  count: "6+",  color: "#00f5ff" },
            { label: "Frameworks", count: "10+", color: "#b400ff" },
            { label: "AI Models",  count: "8+",  color: "#ff00c8" },
            { label: "Tools",      count: "12+", color: "#0066ff" },
          ].map(stat => (
            <div
              key={stat.label}
              className="glass px-6 py-3 rounded-full flex items-center gap-3 border"
              style={{ borderColor: stat.color + "30" }}
            >
              <span
                className="font-display text-xl font-black"
                style={{ color: stat.color, textShadow: `0 0 12px ${stat.color}` }}
              >
                {stat.count}
              </span>
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* grid-drift keyframe injected inline */}
      <style>{`
        @keyframes grid-drift {
          from { background-position: 0 0; }
          to   { background-position: 40px 40px; }
        }
      `}</style>
    </section>
  )
}
