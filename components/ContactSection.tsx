"use client"
import { useState } from "react"
import { motion } from "framer-motion"

const LINKS = [
  {
    label: "GITHUB",
    handle: "@intelliraff",
    href: "https://github.com/intelliraff",
    color: "#00f5ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LINKEDIN",
    handle: "Akhila Sai Ambadipudi",
    href: "https://www.linkedin.com/in/akhila-sai-ambadipudi-465b1732a",
    color: "#0066ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "LEETCODE",
    handle: "@akhilasaiiii",
    href: "https://leetcode.com/u/akhilasaiiii/",
    color: "#ff00c8",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    label: "EMAIL",
    handle: "akhilasai.02@gmail.com",
    href: "mailto:akhilasai.02@gmail.com",
    color: "#b400ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
]

export default function ContactSection() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 2000)
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-[140px] pointer-events-none"
        style={{ background: "radial-gradient(circle,#b400ff,transparent)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-purple-400 tracking-widest mb-2">// 05</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-widest glow-purple">
            ESTABLISH<span className="text-purple-400"> LINK</span>
          </h2>
          <div className="mx-auto mt-4 w-24 h-px bg-purple-500" />
          <p className="mt-6 font-mono text-xs text-slate-400 tracking-widest max-w-lg mx-auto">
            TRANSMISSION CHANNEL OPEN — INITIATE CONTACT PROTOCOL
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* contact links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="font-mono text-xs text-slate-400 tracking-widest mb-6">[ COMMUNICATION NODES ]</p>
            {LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredLink(l.label)}
                onMouseLeave={() => setHoveredLink(null)}
                className="flex items-center gap-4 glass border rounded-sm p-4 transition-all duration-300 group"
                style={{
                  borderColor: hoveredLink === l.label ? l.color + "60" : l.color + "20",
                  boxShadow: hoveredLink === l.label ? `0 0 20px ${l.color}22` : "none",
                }}
              >
                <div
                  className="w-10 h-10 rounded-sm border flex items-center justify-center shrink-0 transition-colors duration-300"
                  style={{
                    borderColor: l.color + "40",
                    color: l.color,
                    background: hoveredLink === l.label ? l.color + "18" : "transparent",
                  }}
                >
                  {l.icon}
                </div>
                <div className="flex-1">
                  <p className="font-mono text-xs tracking-widest font-bold" style={{ color: l.color }}>{l.label}</p>
                  <p className="font-mono text-xs text-slate-400 mt-0.5">{l.handle}</p>
                </div>
                <span
                  className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: l.color }}
                >
                  CONNECT →
                </span>
              </a>
            ))}
          </motion.div>

          {/* form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-xs text-slate-400 tracking-widest mb-6">[ DIRECT TRANSMISSION ]</p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass border border-green-400/30 rounded-sm p-8 text-center h-full flex flex-col items-center justify-center gap-4"
              >
                <div className="w-16 h-16 rounded-full border-2 border-green-400/60 flex items-center justify-center"
                  style={{ boxShadow: "0 0 20px #00ff8844" }}>
                  <span className="text-green-400 text-2xl">✓</span>
                </div>
                <p className="font-display text-lg font-bold text-green-400 glow-cyan">TRANSMISSION SENT</p>
                <p className="font-mono text-xs text-slate-400">Message received. Response incoming.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass border border-purple-400/20 rounded-sm p-6 space-y-4">
                {[
                  { id: "name",    label: "IDENTIFIER",  type: "text",  ph: "Your name" },
                  { id: "email",   label: "ORIGIN NODE",  type: "email", ph: "your@email.com" },
                ].map(f => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block font-mono text-xs text-slate-400 tracking-widest mb-2">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      value={form[f.id as keyof typeof form]}
                      onChange={e => setForm(x => ({ ...x, [f.id]: e.target.value }))}
                      placeholder={f.ph}
                      className="w-full bg-slate-950/60 border border-slate-700/50 rounded-sm px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-purple-400/60 transition-colors placeholder:text-slate-600"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="block font-mono text-xs text-slate-400 tracking-widest mb-2">
                    TRANSMISSION DATA
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={e => setForm(x => ({ ...x, message: e.target.value }))}
                    placeholder="Your message..."
                    className="w-full bg-slate-950/60 border border-slate-700/50 rounded-sm px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-purple-400/60 transition-colors resize-none placeholder:text-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full font-mono text-xs tracking-widest py-3 border border-purple-400/50 text-purple-400 hover:bg-purple-400 hover:text-background transition-all duration-300 rounded-sm disabled:opacity-60"
                  style={{ boxShadow: "0 0 20px #b400ff22" }}
                >
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-3 h-3 border border-purple-400 border-t-transparent rounded-full animate-spin" />
                      TRANSMITTING...
                    </span>
                  ) : "SEND TRANSMISSION"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
