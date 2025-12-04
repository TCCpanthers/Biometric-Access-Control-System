export default function Contact() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Contato</h1>
        <p className="text-muted-foreground">Fale conosco</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6">
          <div className="space-y-4">
            <input className="w-full rounded-md border bg-background p-3" placeholder="Seu nome" />
            <input className="w-full rounded-md border bg-background p-3" placeholder="Seu e-mail" />
            <textarea className="w-full rounded-md border bg-background p-3 h-32" placeholder="Mensagem" />
            <button className="rounded-md bg-primary text-primary-foreground px-4 py-2">Enviar</button>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <div className="h-64 w-full rounded-md bg-muted" />
        </div>
      </div>
    </div>
  )
}