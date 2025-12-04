import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export default function FAQ() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">FAQ</h1>
        <p className="text-muted-foreground">Perguntas frequentes</p>
      </div>
      <Accordion type="single" collapsible className="rounded-xl border bg-card p-6">
        <AccordionItem value="item-1">
          <AccordionTrigger>Como funciona a autenticação biométrica?</AccordionTrigger>
          <AccordionContent>Os dados biométricos são processados e comparados com alta precisão.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Como alterno entre temas?</AccordionTrigger>
          <AccordionContent>Use o seletor no topo para escolher Claro, Escuro ou Sistema.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Os dashboards são em tempo real?</AccordionTrigger>
          <AccordionContent>Os gráficos refletem dados atualizados conforme disponíveis.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}