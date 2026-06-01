"use client"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const TERMINAL_LOGS = [
  { text: "> Research modules loaded", color: "text-green-400" },
  { text: "> GNSS prediction engine online", color: "text-cyan-400" },
  { text: "> AI forecasting systems active", color: "text-blue-400" },
  { text: "> IoT sensor networks connected", color: "text-purple-400" },
  { text: "> Neural interface ready_", color: "text-pink-400" },
]




export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-cyan-400 tracking-widest mb-2">// 01</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-widest glow-cyan">
            ABOUT<span className="text-cyan-400"> ME</span>
          </h2>
          <div className="mx-auto mt-4 w-24 h-px bg-cyan-400" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass border border-cyan-400/20 rounded-sm p-6 border-animate">
              <p className="font-mono text-xs text-cyan-400 tracking-widest mb-4">[ IDENTITY_PROFILE ]</p>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                I&apos;m{" "}
                <span className="text-cyan-400 font-semibold">Akhila Sai Ambadipudi</span>, a B.Tech Computer Science Engineer with a passion for building intelligent systems at the frontier of AI and real-world applications.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base mt-4">
                Currently a{" "}
                <span className="text-purple-400 font-semibold">Summer Intern at IIT Ropar – Vicharana Shala</span>, working on AI and machine learning research involving intelligent systems, deep learning workflows, and data-driven analysis.
              </p>

            </div>


          </motion.div>

          {/* right: terminal + role */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* terminal */}
            <div className="glass border border-green-400/20 rounded-sm p-5 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-green-400/20 pb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <span className="w-3 h-3 rounded-full bg-green-400/60" />
                <span className="ml-2 text-xs text-slate-400">NEURAL_OS ~ system.log</span>
              </div>
              {TERMINAL_LOGS.map((l, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.25 }}
                  viewport={{ once: true }}
                  className={`${l.color} mb-1 text-xs`}
                >
                  {l.text}
                </motion.p>
              ))}
            </div>

            {/* role card */}
            <div className="glass border border-purple-400/20 rounded-sm p-6">
              <p className="font-mono text-xs text-purple-400 tracking-widest mb-4">[ CURRENT MISSION ]</p>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm border border-purple-400/40 flex items-center justify-center shrink-0 mt-1 text-purple-400 text-lg">
                  ⬡
                </div>
                <div>
                  <p className="text-white font-semibold">Summer Intern</p>
                  <p className="text-cyan-400 text-sm mt-0.5">IIT Ropar – Vicharana Shala</p>
                  <p className="font-mono text-xs text-slate-500 mt-0.5">June 2026 – Present</p>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    Working on AI and machine learning research initiatives involving intelligent systems, deep learning workflows, data-driven analysis, and real-world problem solving.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {["ACTIVE","AI / ML","RESEARCH"].map(t => (
                      <span key={t} className="font-mono text-xs px-2 py-0.5 border border-cyan-400/30 text-cyan-400 rounded-sm">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
