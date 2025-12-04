import ParallaxScene from "@/components/visual/ParallaxScene"
import { useEffect, useRef } from "react"

export default function Blog() {
  const posts = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    title: "Título do Post",
    excerpt: "Resumo breve do conteúdo do post.",
  }))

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

  return (
    <div ref={rootRef} className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-animated p-10 noise-overlay">
        <ParallaxScene />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">Blog</h1>
          <p className="text-muted-foreground">Novidades e artigos</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map(p => (
          <div key={p.id} className="rounded-xl border bg-card p-6 hover:shadow-lg transition tilt-hover reveal-on-scroll">
            <div className="h-32 w-full rounded-md bg-muted mb-4" />
            <div className="text-lg font-semibold">{p.title}</div>
            <div className="text-sm text-muted-foreground">{p.excerpt}</div>
          </div>
        ))}
      </div>
    </div>
  )
}