import { useLocation, Link } from "react-router-dom"

export function Breadcrumbs() {
  const location = useLocation()
  const parts = location.pathname.split("/").filter(Boolean)
  const items = parts.map((part, idx) => {
    const path = "/" + parts.slice(0, idx + 1).join("/")
    return { label: part, path }
  })

  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground">
      <Link to="/" className="hover:text-foreground">Início</Link>
      {items.map((item, i) => (
        <span key={item.path} className="flex items-center gap-2">
          <span>/</span>
          {i === items.length - 1 ? (
            <span className="text-foreground capitalize">{item.label}</span>
          ) : (
            <Link to={item.path} className="hover:text-foreground capitalize">{item.label}</Link>
          )}
        </span>
      ))}
    </nav>
  )
}