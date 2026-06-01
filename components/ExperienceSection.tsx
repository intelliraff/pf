"use client"
import { motion } from "framer-motion"

const TIMELINE = [
  {
    period: "June 2026 – Present",
    role: "Summer Intern",
    org: "IIT Ropar – Vicharana Shala",
    color: "#00f5ff",
    description:
      "Working on AI and machine learning research initiatives involving intelligent systems, deep learning workflows, data-driven analysis, and real-world problem solving.",
    tags: ["AI","Machine Learning","Deep Learning","Research"],
    status: "ACTIVE",
  },
  {
    period: "July 2025 – September 2025",
    role: "Research Intern",
    org: "IIT Tirupati – PNT Research Labs",
    color: "#0066ff",
    description:
      "Developed deep learning models including RNN, LSTM, and GRU for forecasting ionospheric scintillation indices using BeiDou satellite observations and signal quality parameters.",
    tags: ["RNN","LSTM","GRU","GNSS","TensorFlow","Python"],
    status: "COMPLETED",
  },
  {
    period: "December 2025",
    role: "CMR Hackathon",
    org: "Participant",
    color: "#b400ff",
    description:
      "Participated in CMR Hackathon, contributing to AI-driven solution development, rapid prototyping, system design, and collaborative engineering workflows.",
    tags: ["AI","Rapid Prototyping","System Design","Team"],
    status: "COMPLETED",
  },
  {
    period: "2023 – Present",
    role: "B.Tech Computer Science Engineering",
    org: "R.V.R. & J.C. College of Engineering · Acharya Nagarjuna University · Guntur, AP",
    color: "#ff00c8",
    description:
      "CGPA 9.57 · Rank #3 in department. Coursework spanning Artificial Intelligence, Machine Learning, Data Structures, Operating Systems, Computer Networks, and IoT Systems.",
    tags: ["CSE","AI","ML","CGPA 9.57","Rank #3"],
    status: "ONGOING",
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-blue-400 tracking-widest mb-2">// 04</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-widest glow-electric">
            MISSION<span className="text-blue-400"> LOG</span>
          </h2>
          <div className="mx-auto mt-4 w-24 h-px bg-blue-500" />
        </motion.div>

        {/* timeline */}
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-transparent" />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative pl-14"
              >
                {/* node */}
                <div className="absolute left-0 top-5 -translate-y-1/2">
                  <div
                    className="w-10 h-10 rounded-sm border-2 flex items-center justify-center"
                    style={{ borderColor: item.color, background: item.color + "18", boxShadow: `0 0 12px ${item.color}44` }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  </div>
                  {/* pulse */}
                  <div
                    className="absolute inset-0 rounded-sm ping-neon"
                    style={{ borderColor: item.color, border: `1px solid ${item.color}` }}
                  />
                </div>

                {/* card */}
                <div className="glass border rounded-sm p-5 hover:scale-[1.01] transition-transform duration-300"
                  style={{ borderColor: item.color + "25" }}>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <span className="font-mono text-xs text-slate-400 tracking-widest">{item.period}</span>
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded-sm border"
                      style={{ color: item.color, borderColor: item.color + "40" }}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.role}</h3>
                  <p className="font-mono text-xs mt-0.5 mb-3" style={{ color: item.color }}>{item.org}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map(t => (
                      <span key={t} className="font-mono text-xs px-2 py-0.5 bg-slate-900/60 border border-slate-700/40 text-slate-300 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
