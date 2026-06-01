"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

/* ── project data ── */
const PROJECTS = [
  {
    id: 1,
    title: "AI-Based GNSS Scintillation Forecasting",
    subtitle: "IIT Tirupati PNT Research Labs",
    color: "#00f5ff",
    accentColor: "#0066ff",
    tags: ["GRU", "LSTM", "RNN", "Python", "TensorFlow", "GNSS"],
    description:
      "Developed and evaluated deep learning models (RNN, LSTM, and GRU) for forecasting ionospheric scintillation indices using BeiDou satellite observations.",
    metrics: [
      { label: "MAE",  value: "0.032", note: "S4 index" },
      { label: "RMSE", value: "0.047", note: "σφ index" },
      { label: "R²",   value: "0.961", note: "GRU model" },
    ],
    insight: "GRU achieved highest prediction accuracy",
    highlights: [
      "Deep learning model comparison: RNN / LSTM / GRU",
      "BeiDou satellite dataset for ionospheric analysis",
      "Forecasting S4 and σφ scintillation indices",
    ],
    icon: "🛰",
  },
  {
    id: 2,
    title: "Flowra – Autonomous Flood Prediction",
    subtitle: "Full-Stack IoT + AI Platform",
    color: "#0066ff",
    accentColor: "#00f5ff",
    tags: ["LSTM", "React", "Node.js", "IoT", "MongoDB", "GPS"],
    description:
      "End-to-end flood prediction system combining IoT sensor networks with LSTM forecasting. Real-time alerts dispatched to emergency services with GPS-tagged risk zones.",
    metrics: [
      { label: "Accuracy", value: "94.2%", note: "flood risk" },
      { label: "Latency",  value: "<2s",   note: "alert time" },
      { label: "Sensors",  value: "24",    note: "IoT nodes" },
    ],
    alerts: ["FLOOD RISK DETECTED", "EMERGENCY ALERT TRANSMITTED"],
    highlights: [
      "Live IoT sensor network visualization",
      "LSTM time-series flood prediction",
      "Automated SMS / email emergency alerts",
    ],
    icon: "🌊",
  },
]

function MetricsRow({ metrics, color }: { metrics: { label: string; value: string; note: string }[]; color: string }) {
  return (
    <div className="flex gap-4 mt-4">
      {metrics.map(m => (
        <div key={m.label} className="flex-1 glass border rounded-sm p-3 text-center" style={{ borderColor: color + "30" }}>
          <p className="font-display text-xl font-bold" style={{ color, textShadow: `0 0 10px ${color}88` }}>{m.value}</p>
          <p className="font-mono text-xs text-slate-400 mt-0.5">{m.label}</p>
          <p className="font-mono text-xs text-slate-500">{m.note}</p>
        </div>
      ))}
    </div>
  )
}

function RainAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-px opacity-30"
          style={{
            left: `${(i / 18) * 100}%`,
            height: `${20 + Math.random() * 30}px`,
            background: "linear-gradient(180deg, transparent, #0066ff, transparent)",
            animation: `matrix-fall ${1.2 + Math.random() * 1.5}s ${Math.random() * 2}s linear infinite`,
          }}
        />
      ))}
    </div>
  )
}

function SatelliteOrbit({ color }: { color: string }) {
  return (
    <div className="absolute top-4 right-4 w-16 h-16 pointer-events-none">
      <div className="w-full h-full rounded-full border border-cyan-400/20 slow-spin" />
      <div
        className="absolute w-2 h-2 rounded-full orbit top-1/2 left-1/2"
        style={{
          "--orbit-r": "28px",
          "--orbit-dur": "3s",
          marginTop: "-4px", marginLeft: "-4px",
          background: color,
          boxShadow: `0 0 6px ${color}`,
        } as React.CSSProperties}
      />
    </div>
  )
}

export default function ProjectsSection() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-[140px] pointer-events-none"
        style={{ background: "radial-gradient(circle,#0066ff,transparent)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-pink-400 tracking-widest mb-2">// 03</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-widest glow-magenta">
            PROJECT<span className="text-pink-400"> ARCHIVES</span>
          </h2>
          <div className="mx-auto mt-4 w-24 h-px bg-pink-500" />
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              viewport={{ once: true }}
              className="relative glass border rounded-sm overflow-hidden cursor-pointer group"
              style={{ borderColor: p.color + "30" }}
              onClick={() => setActive(active === p.id ? null : p.id)}
              role="button"
              aria-expanded={active === p.id}
            >
              {/* animated border glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-sm"
                style={{ boxShadow: `inset 0 0 30px ${p.color}18, 0 0 20px ${p.color}18` }}
              />

              {p.id === 2 && <RainAnimation />}
              <SatelliteOrbit color={p.color} />

              {/* header row */}
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-sm border flex items-center justify-center shrink-0 text-2xl"
                    style={{ borderColor: p.color + "40", background: p.color + "12" }}
                  >
                    {p.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-display text-lg md:text-xl font-bold text-white" style={{ textShadow: `0 0 20px ${p.color}44` }}>
                        {p.title}
                      </h3>
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded-sm border"
                        style={{ color: p.color, borderColor: p.color + "40" }}
                      >
                        LIVE
                      </span>
                    </div>
                    <p className="font-mono text-xs mt-1" style={{ color: p.accentColor }}>{p.subtitle}</p>
                  </div>
                  <div className="shrink-0 font-mono text-xs text-slate-400 mt-1">
                    [{active === p.id ? "CLOSE" : "EXPAND"}]
                  </div>
                </div>

                {/* tags */}
                <div className="flex flex-wrap gap-2 mt-5 ml-17">
                  {p.tags.map(t => (
                    <span key={t} className="font-mono text-xs px-2 py-0.5 bg-slate-900/60 border border-slate-700/50 text-slate-300 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* expanded */}
              <AnimatePresence>
                {active === p.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden border-t"
                    style={{ borderColor: p.color + "20" }}
                  >
                    <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
                      {/* left */}
                      <div>
                        <p className="font-mono text-xs text-slate-400 tracking-widest mb-3">[ MISSION BRIEF ]</p>
                        <p className="text-slate-300 text-sm leading-relaxed">{p.description}</p>

                        <div className="mt-5 space-y-2">
                          {p.highlights.map(h => (
                            <div key={h} className="flex items-start gap-2 text-sm text-slate-300">
                              <span style={{ color: p.color }}>▸</span>
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>

                        {"alerts" in p && (
                          <div className="mt-5 space-y-2">
                            {(p.alerts as string[]).map(a => (
                              <motion.div
                                key={a}
                                animate={{ opacity: [1, 0.4, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="font-mono text-xs px-3 py-2 border border-red-500/50 text-red-400 bg-red-500/10 rounded-sm"
                              >
                                ⚠ {a}
                              </motion.div>
                            ))}
                          </div>
                        )}

                        {"insight" in p && (
                          <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-5 font-mono text-xs px-3 py-2 border border-green-400/40 text-green-400 bg-green-400/10 rounded-sm"
                          >
                            ✦ INSIGHT: {p.insight}
                          </motion.div>
                        )}
                      </div>

                      {/* right – metrics */}
                      <div>
                        <p className="font-mono text-xs text-slate-400 tracking-widest mb-3">[ PERFORMANCE METRICS ]</p>
                        <MetricsRow metrics={p.metrics} color={p.color} />

                        {/* chart bars */}
                        <div className="mt-6 space-y-3">
                          {p.metrics.map((m, mi) => (
                            <div key={m.label}>
                              <div className="flex justify-between mb-1">
                                <span className="font-mono text-xs text-slate-400">{m.label}</span>
                                <span className="font-mono text-xs" style={{ color: p.color }}>{m.value}</span>
                              </div>
                              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ background: `linear-gradient(90deg, ${p.color}66, ${p.color})` }}
                                  initial={{ width: "0%" }}
                                  animate={{ width: `${65 + mi * 12}%` }}
                                  transition={{ duration: 1, delay: mi * 0.2, ease: "easeOut" }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
