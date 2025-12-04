import { Fingerprint, Shield, BarChart3, Sparkles } from "lucide-react"
import ParallaxScene from "@/components/visual/ParallaxScene"
import { useEffect, useRef } from "react"

export default function Features() {
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible")
      })
    }, { threshold: 0.12 })
    root.querySelectorAll<HTMLElement>(".reveal-on-scroll, .stagger").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  const features = [
    { icon: Fingerprint, title: "Biometria", desc: "Autenticação confiável com dados biométricos." },
    { icon: Shield, title: "Segurança", desc: "Criptografia e melhores práticas de proteção." },
    { icon: BarChart3, title: "Dashboards", desc: "Visualizações ricas e interativas." },
    { icon: Sparkles, title: "UX Premium", desc: "Microinterações e animações elegantes." },
  ]

  return (
    <div ref={rootRef} className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-animated p-10 noise-overlay">
        <ParallaxScene />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">Recursos</h1>
          <p className="text-muted-foreground">Uma camada premium de design e interatividade</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map(f => (
          <div key={f.title} className="group rounded-xl border bg-card p-6 transition-all hover:shadow-lg tilt-hover">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="text-lg font-semibold">{f.title}</div>
            <div className="text-sm text-muted-foreground">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}