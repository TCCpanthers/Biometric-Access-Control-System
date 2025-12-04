import { useEffect, useState } from "react"
import FingerprintLoader from "./FingerprintLoader"

export default function GlobalLoadingIndicator() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const onStart = () => setCount((c) => c + 1)
    const onStop = () => setCount((c) => Math.max(0, c - 1))
    document.addEventListener("global-loading-start", onStart as EventListener)
    document.addEventListener("global-loading-stop", onStop as EventListener)
    return () => {
      document.removeEventListener("global-loading-start", onStart as EventListener)
      document.removeEventListener("global-loading-stop", onStop as EventListener)
    }
  }, [])

  if (count <= 0) return null
  return <FingerprintLoader text="Processando..." />
}