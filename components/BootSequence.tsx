"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const BOOT_LINES = [
  { text: "INITIALIZING NEURAL INTERFACE...",    delay: 0 },
  { text: "LOADING AI PREDICTION ENGINE...",      delay: 600 },
  { text: "CONNECTING TO SATELLITE GRID...",      delay: 1200 },
  { text: "GNSS SCINTILLATION MODULE ONLINE...",  delay: 1800 },
  { text: "NEURAL NETWORKS CALIBRATED...",        delay: 2400 },
  { text: "[ ACCESS GRANTED ]",                   delay: 3000 },
]

interface Props { onDone: () => void }

export default function BootSequence({ onDone }: Props) {
  const [visible, setVisible] = useState<number[]>([])
  const [done,    setDone]    = useState(false)

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => setVisible(v => [...v, i]), line.delay)
    })
    setTimeout(() => setDone(true), 3700)
    setTimeout(onDone, 4400)
  }, [onDone])

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="boot"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center cyber-grid scanlines"
        >
          {/* corner decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-cyan" />
          <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-cyan" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-cyan" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-cyan" />

          <div className="w-full max-w-xl px-8 space-y-3">
            {BOOT_LINES.map((line, i) => (
              <AnimatePresence key={i}>
                {visible.includes(i) && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`font-mono text-sm ${
                      i === BOOT_LINES.length - 1
                        ? "text-green text-base font-bold glow-cyan mt-6"
                        : "text-muted-foreground"
                    }`}
                  >
                    {i < BOOT_LINES.length - 1 && (
                      <span className="text-cyan mr-2">&gt;</span>
                    )}
                    {line.text}
                    {i === visible[visible.length - 1] && i < BOOT_LINES.length - 1 && (
                      <span className="blink ml-1 text-cyan">_</span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>

          {/* progress bar */}
          {done === false && (
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64">
              <div className="h-px bg-muted overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-cyan"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.6, ease: "linear" }}
                />
              </div>
              <p className="font-mono text-xs text-muted-foreground text-center mt-2">BOOTING NEURAL OS v3.7</p>
            </div>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
