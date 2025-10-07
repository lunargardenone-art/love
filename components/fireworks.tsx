"use client"

import { useEffect, useRef } from "react"

export function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Particle[] = []
    const fireworks: Firework[] = []

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      alpha: number
      color: string
      gravity: number

      constructor(x: number, y: number, color: string) {
        this.x = x
        this.y = y
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 3 + 1 // mais devagar
        this.vx = Math.cos(angle) * speed
        this.vy = Math.sin(angle) * speed
        this.alpha = 1
        this.color = color
        this.gravity = 0.03 // menos "queda" para suavizar
      }

      update() {
        this.vy += this.gravity
        this.x += this.vx
        this.y += this.vy
        this.alpha -= 0.002 // partículas duram mais tempo
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save()
        ctx.globalAlpha = this.alpha
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    class Firework {
      x: number
      y: number
      targetY: number
      vy: number
      exploded: boolean
      color: string

      constructor(x: number, targetY: number) {
        this.x = x
        this.y = canvas!.height
        this.targetY = targetY
        this.vy = -4 // sobe mais devagar
        this.exploded = false
        const colors = ["#FF1744", "#F50057", "#FFB3C6", "#FFC2D4", "#FFE5EC", "#FFFFFF"]
        this.color = colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        if (!this.exploded) {
          this.y += this.vy
          if (this.y <= this.targetY) {
            this.explode()
          }
        }
      }

      explode() {
        this.exploded = true
        for (let i = 0; i < 100; i++) {
          particles.push(new Particle(this.x, this.y, this.color))
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        if (!this.exploded) {
          ctx.fillStyle = this.color
          ctx.beginPath()
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    let startTime = Date.now()
    let running = true
    const FIREWORKS_DURATION = 30 // segundos

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const elapsed = (Date.now() - startTime) / 1000
      if (running && elapsed < FIREWORKS_DURATION) {
        if (Math.random() < 0.05) {
          const x = Math.random() * canvas.width
          const targetY = Math.random() * canvas.height * 0.5
          fireworks.push(new Firework(x, targetY))
        }
      } else {
        running = false
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update()
        fireworks[i].draw(ctx)
        if (fireworks[i].exploded) {
          fireworks.splice(i, 1)
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update()
        particles[i].draw(ctx)
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1)
        }
      }

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)


    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}
