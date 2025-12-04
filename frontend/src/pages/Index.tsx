import ParallaxScene from "@/components/visual/ParallaxScene"

const Index = () => {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl bg-animated p-14 noise-overlay">
        <ParallaxScene />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h1 className="mb-3 text-4xl font-bold">Sistema de Controle de Acesso Biométrico</h1>
          <p className="text-lg text-muted-foreground">Segurança, performance e uma experiência visual de alto nível</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a href="/dashboard" className="btn-gradient">Explorar Dashboard</a>
            <a href="/profile" className="rounded-md border px-4 py-2">Ver Perfil</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
