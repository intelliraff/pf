"use client"
import { useEffect, useRef } from "react"

interface Particle { x:number; y:number; vx:number; vy:number; r:number; alpha:number; color:string }

const COLORS = ["#00f5ff","#0066ff","#b400ff","#ff00c8"]

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    let W = window.innerWidth, H = window.innerHeight
    canvas.width = W; canvas.height = H

    const N = 80
    const particles: Particle[] = Array.from({length:N}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4,
      r: Math.random()*1.5+0.5,
      alpha: Math.random()*0.6+0.2,
      color: COLORS[Math.floor(Math.random()*COLORS.length)]
    }))

    let mx = W/2, my = H/2
    const onMouse = (e:MouseEvent) => { mx=e.clientX; my=e.clientY }
    window.addEventListener("mousemove", onMouse)

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W; canvas.height = H
    }
    window.addEventListener("resize", resize)

    let animId: number
    const draw = () => {
      ctx.clearRect(0,0,W,H)
      for (const p of particles) {
        const dx = mx-p.x, dy = my-p.y
        const dist = Math.sqrt(dx*dx+dy*dy)
        if (dist < 120) { p.vx += dx/dist*0.02; p.vy += dy/dist*0.02 }
        p.vx *= 0.98; p.vy *= 0.98
        p.x += p.vx; p.y += p.vy
        if (p.x<0) p.x=W; if (p.x>W) p.x=0
        if (p.y<0) p.y=H; if (p.y>H) p.y=0

        ctx.beginPath()
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        ctx.globalAlpha = 1
      }

      // draw connecting lines
      for (let i=0;i<N;i++) {
        for (let j=i+1;j<N;j++) {
          const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y
          const d=Math.sqrt(dx*dx+dy*dy)
          if (d<120) {
            ctx.beginPath()
            ctx.strokeStyle = "#0066ff"
            ctx.globalAlpha = (1-d/120)*0.15
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x,particles[i].y)
            ctx.lineTo(particles[j].x,particles[j].y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("mousemove", onMouse)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
