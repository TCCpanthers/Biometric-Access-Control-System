import { useEffect, useState } from "react"
import { Fingerprint } from "lucide-react"

export default function FingerprintLoader({ text = "Verificando identidade...", duration = 1800 }: { text?: string; duration?: number }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), duration)
    return () => clearTimeout(t)
  }, [duration])
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm flex items-center justify-center">
      <div className="relative w-[280px] h-[280px]">
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <linearGradient id="fp-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-corner,rgba(99,102,241,0.25),transparent_70%)]" />
        <div className="absolute inset-0 fp-glow" />
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <Fingerprint className="fp-icon w-[180px] h-[180px]" />
        </div>
        <div className="absolute inset-0 fp-scan" />
      </div>
      <div className="absolute mt-56 text-sm text-muted-foreground fp-text">
        {text}
      </div>
    </div>
  )
}