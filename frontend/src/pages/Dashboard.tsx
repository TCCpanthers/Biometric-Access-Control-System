"use client"

import { useEffect, useState } from "react"
import { Users, GraduationCap, Briefcase, Building2, User, UserCog, UserCheck, UserPlus } from "lucide-react"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { StatCard } from "@/components/dashboard/StatCard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/services/api"
import { useToast } from "@/hooks/use-toast"
import ParallaxScene from "@/components/visual/ParallaxScene"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPeople: 0,
    totalStudents: 0,
    totalEmployees: 0,
    totalUnits: 0,
  })
  const [peopleBreakdown, setPeopleBreakdown] = useState({
    student: 0,
    teacher: 0,
    employee: 0,
    coordinator: 0,
    inspector: 0,
    visitor: 0,
  })
  const [unitBreakdown, setUnitBreakdown] = useState({
    fatec: 0,
    etec: 0,
    fatec_extension: 0,
    etec_extension: 0,
  })
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    loadStats()
    const id = setInterval(() => {
      loadStats()
    }, 30000)
    return () => clearInterval(id)
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)

      const response = await api.get("/dashboard/statistics")

      console.log("[v0] Dashboard response:", response.data)

      const stats = response.data.statistics || {
        totalPeople: 0,
        totalStudents: 0,
        totalEmployees: 0,
        totalUnits: 0,
      }

      setStats(stats)

      const pb = await api.get("/dashboard/people-breakdown")
      setPeopleBreakdown(pb.data.breakdown || peopleBreakdown)

      const ub = await api.get("/dashboard/unit-breakdown")
      setUnitBreakdown(ub.data.breakdown || unitBreakdown)
    } catch (error: any) {
      console.error("[v0] Error loading stats:", error)

      let errorMessage = "Erro ao carregar estatísticas"
      if (error.response?.status === 400) {
        errorMessage = `Erro de validação: ${error.response?.data?.error || "Parâmetros inválidos"}`
      } else if (error.code === "ECONNABORTED" || error.message.includes("timeout")) {
        errorMessage = "Timeout - Verifique se o backend está rodando"
      } else if (error.response?.data?.error || error.response?.data?.message) {
        errorMessage = error.response.data.error || error.response.data.message
      }

      toast({
        title: "Erro ao carregar estatísticas",
        description: errorMessage,
        variant: "destructive",
      })

      setStats({
        totalPeople: 0,
        totalStudents: 0,
        totalEmployees: 0,
        totalUnits: 0,
      })
      setPeopleBreakdown({ student: 0, teacher: 0, employee: 0, coordinator: 0, inspector: 0, visitor: 0 })
      setUnitBreakdown({ fatec: 0, etec: 0, fatec_extension: 0, etec_extension: 0 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-animated p-6 noise-overlay">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do sistema de controle de acesso</p>
        </div>
        <ParallaxScene />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total de Pessoas" value={stats.totalPeople} icon={Users} loading={loading} />
        <StatCard title="Alunos" value={stats.totalStudents} icon={GraduationCap} loading={loading} />
        <StatCard title="Funcionários" value={stats.totalEmployees} icon={Briefcase} loading={loading} />
        <StatCard title="Unidades" value={stats.totalUnits} icon={Building2} loading={loading} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Pessoas</CardTitle>
            <CardDescription>Resumo por tipo de pessoa</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                student: { label: "Alunos", color: "hsl(var(--accent))", icon: GraduationCap },
                teacher: { label: "Professores", color: "hsl(var(--secondary))", icon: Users },
                employee: { label: "Funcionários", color: "hsl(var(--primary))", icon: Briefcase },
                coordinator: { label: "Coordenadores", color: "hsl(var(--muted))", icon: UserCog },
                inspector: { label: "Inspetores", color: "hsl(var(--primary))", icon: UserCheck },
                visitor: { label: "Visitantes", color: "hsl(var(--secondary))", icon: UserPlus },
              }}
              className="h-[280px] sm:h-64 overflow-hidden"
            >
              <BarChart data={[{ name: "", ...peopleBreakdown }]}> 
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" hide />
                <YAxis allowDecimals={false} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      indicator="line"
                      labelFormatter={(value) => value}
                    />
                  }
                />
                <Bar dataKey="student" fill="var(--color-student)" radius={6} />
                <Bar dataKey="teacher" fill="var(--color-teacher)" radius={6} />
                <Bar dataKey="employee" fill="var(--color-employee)" radius={6} />
                <Bar dataKey="coordinator" fill="var(--color-coordinator)" radius={6} />
                <Bar dataKey="inspector" fill="var(--color-inspector)" radius={6} />
                <Bar dataKey="visitor" fill="var(--color-visitor)" radius={6} />
                <ChartLegend content={<ChartLegendContent verticalAlign="top" />} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas de Unidades</CardTitle>
            <CardDescription>Tipos e extensões</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                fatec: { label: "Fatec", color: "hsl(var(--primary))" },
                etec: { label: "Etec", color: "hsl(var(--accent))" },
                fatec_extension: { label: "Fatec Ext.", color: "hsl(var(--secondary))" },
                etec_extension: { label: "Etec Ext.", color: "hsl(var(--muted))" },
              }}
              className="h-[280px] sm:h-64 overflow-hidden"
            >
              <BarChart data={[{ name: "", ...unitBreakdown }]}> 
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" hide />
                <YAxis allowDecimals={false} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      indicator="line"
                      labelFormatter={(value) => value}
                    />
                  }
                />
                <Bar dataKey="fatec" fill="var(--color-fatec)" radius={6} />
                <Bar dataKey="etec" fill="var(--color-etec)" radius={6} />
                <Bar dataKey="fatec_extension" fill="var(--color-fatec_extension)" radius={6} />
                <Bar dataKey="etec_extension" fill="var(--color-etec_extension)" radius={6} />
                <ChartLegend content={<ChartLegendContent verticalAlign="top" />} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
