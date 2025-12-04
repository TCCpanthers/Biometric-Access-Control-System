import { useEffect, useState } from "react"

export default function ActionSuccess() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const handler = () => {
      setShow(true)
      setTimeout(() => setShow(false), 1200)
    }
    document.addEventListener("global-success", handler)
    return () => document.removeEventListener("global-success", handler)
  }, [])

  if (!show) return null
  return (
    <div className="fixed inset-0 z-[60] pointer-events-none">
      <div className="absolute top-6 right-6 w-10 h-10">
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path d="M9 12l2 2 4-4" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" className="check-anim" />
        </svg>
      </div>
    </div>
  )
}