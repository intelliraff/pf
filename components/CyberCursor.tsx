"use client"
import { useEffect, useRef } from "react"

export default function CyberCursor() {
  const outerRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const outer = outerRef.current
    const dot = dotRef.current
    if (!outer || !dot) return

    let mx = 0, my = 0
    let ox = 0, oy = 0

    const move = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + "px"
      dot.style.top  = my + "px"
    }

    const raf = () => {
      ox += (mx - ox) * 0.12
      oy += (my - oy) * 0.12
      outer.style.left = ox + "px"
      outer.style.top  = oy + "px"
      requestAnimationFrame(raf)
    }

    const onEnter = () => { outer.style.transform = "translate(-50%,-50%) scale(1.8)"; outer.style.borderColor = "#ff00c8" }
    const onLeave = () => { outer.style.transform = "translate(-50%,-50%) scale(1)";   outer.style.borderColor = "rgba(0,245,255,0.85)" }

    document.addEventListener("mousemove", move)
    document.querySelectorAll("a,button,[role=button]").forEach(el => {
      el.addEventListener("mouseenter", onEnter)
      el.addEventListener("mouseleave", onLeave)
    })

    const id = requestAnimationFrame(raf)
    return () => {
      document.removeEventListener("mousemove", move)
      cancelAnimationFrame(id)
    }
  }, [])

  return (
    <>
      <div ref={outerRef} className="cursor-outer" aria-hidden="true" />
      <div ref={dotRef}   className="cursor-dot"   aria-hidden="true" />
    </>
  )
}
