import ParallaxScene from "@/components/visual/ParallaxScene"
import { useEffect, useRef } from "react"
export default function About() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible")
      })
    }, { threshold: 0.15 })
    root.querySelectorAll<HTMLElement>(".reveal-on-scroll, .stagger").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={rootRef} className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl gradient-primary p-10">
        <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_10%_10%,rgba(255,255,255,0.12),transparent_40%)]" />
        <ParallaxScene />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">Sobre Nós</h1>
          <p className="text-muted-foreground">Nossa missão, valores e jornada</p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3 stagger">
        <div className="rounded-xl border bg-card p-6 backdrop-blur tilt-hover">
          <div className="text-4xl font-bold">10+</div>
          <div className="text-muted-foreground">Anos de experiência</div>
        </div>
        <div className="rounded-xl border bg-card p-6 backdrop-blur tilt-hover">
          <div className="text-4xl font-bold">50k+</div>
          <div className="text-muted-foreground">Usuários atendidos</div>
        </div>
        <div className="rounded-xl border bg-card p-6 backdrop-blur tilt-hover">
          <div className="text-4xl font-bold">99.9%</div>
          <div className="text-muted-foreground">Disponibilidade</div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 stagger">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="text-xl font-semibold">Nossa História</h2>
          <p className="text-muted-foreground">Evoluímos com foco em segurança, usabilidade e inovação.</p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <h2 className="text-xl font-semibold">Valores</h2>
          <p className="text-muted-foreground">Transparência, confiabilidade e excelência no atendimento.</p>
        </div>
      </section>
    </div>
  )
}