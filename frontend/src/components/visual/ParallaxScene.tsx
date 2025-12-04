import { useEffect, useRef } from "react"

export default function ParallaxScene() {
  const ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    const canvas = canvasRef.current
    if (!el || !canvas) return

    let px = 0, py = 0
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      px = (e.clientX - rect.left) / rect.width - 0.5
      py = (e.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty("--px", px.toString())
      el.style.setProperty("--py", py.toString())
    }
    el.addEventListener("mousemove", onMove)

    const ctx = canvas.getContext("2d")
    if (!ctx) return
    let w = (canvas.width = el.clientWidth)
    let h = (canvas.height = el.clientHeight)
    const onResize = () => {
      w = canvas.width = el.clientWidth
      h = canvas.height = el.clientHeight
    }
    window.addEventListener("resize", onResize)

    const particles: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = []
    const count = Math.min(80, Math.floor((w * h) / 12000))
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        a: Math.random() * 0.5 + 0.3,
      })
    }

    const rootStyle = getComputedStyle(document.documentElement)
    const primary = rootStyle.getPropertyValue("--primary").trim() || "210 80% 66%"
    const accent = rootStyle.getPropertyValue("--accent").trim() || "210 40% 96.1%"

    const step = () => {
      raf = requestAnimationFrame(step)
      ctx!.clearRect(0, 0, w, h)
      ctx!.globalCompositeOperation = "lighter"
      particles.forEach(p => {
        p.x += p.vx + px * 0.4
        p.y += p.vy + py * 0.4
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        const grad = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
        grad.addColorStop(0, `hsla(${primary} / ${p.a})`)
        grad.addColorStop(1, `hsla(${accent} / 0)`) 
        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2)
        ctx!.fill()
      })
      ctx!.globalCompositeOperation = "source-over"
    }
    step()

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("mousemove", onMove)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/14 blur-2xl" style={{ transform: `translate3d(calc(var(--px)*20px), calc(var(--py)*20px), 0)` }} />
      <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-accent/16 blur-2xl" style={{ transform: `translate3d(calc(var(--px)*40px), calc(var(--py)*40px), 0)` }} />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-secondary/16 blur-2xl" style={{ transform: `translate3d(calc(var(--px)*60px), calc(var(--py)*60px), 0)` }} />
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 25% 10%, rgba(255,255,255,0.35) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(99,102,241,0.25) 0, transparent 50%)" }} />
    </div>
  )
}