"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { api } from "@/services/api"

interface User {
  id: number
  email: string
  full_name: string
  type?: string
  cpf?: string
  unit_id?: number
}

interface AuthContextData {
  signed: boolean
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStoragedData() {
      const storagedToken = localStorage.getItem("access_token")
      const storagedUser = localStorage.getItem("user")

      if (storagedToken && storagedUser) {
        try {
          const userData = JSON.parse(storagedUser)
          setUser(userData)
        } catch (error) {
          // Se der erro ao parsear, limpa tudo
          localStorage.removeItem("access_token")
          localStorage.removeItem("refresh_token")
          localStorage.removeItem("user")
          localStorage.removeItem("access_log_id")
          setUser(null)
        }
      }

      setLoading(false)
    }

    loadStoragedData()
  }, [])

  async function signIn(email: string, password: string) {
    try {
      const response = await api.post("/login", { email, password })

      const { token, person, access_log_id } = response.data

      if (!token) {
        throw new Error("Token não recebido do servidor")
      }

      localStorage.setItem("access_token", token)

      if (access_log_id) {
        localStorage.setItem("access_log_id", access_log_id.toString())
        console.log("[v0] Saved access_log_id to localStorage:", access_log_id)
      }

      // Salva os dados do usuário
      const userData: User = {
        id: person.id,
        email: person.email,
        full_name: person.full_name,
        type: person.type,
        unit_id: person.unit_id,
      }

      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)
    } catch (error: any) {
      throw new Error(error.response?.data?.error || error.response?.data?.message || "Erro ao fazer login")
    }
  }

  async function signOut() {
    const accessLogId = localStorage.getItem("access_log_id")

    if (accessLogId) {
      console.log("[v0] Calling logout API with access_log_id:", accessLogId)

      try {
        // Chama o endpoint de logout com o access_log_id e aguarda a resposta
        await api.post("/logout", { access_log_id: Number(accessLogId) })
        console.log("[v0] Logout API called successfully - session duration and logout time registered")
      } catch (error: any) {
        console.error("[v0] Error calling logout API:", error)
        // Continua com o logout mesmo se a API falhar
      }
    } else {
      console.log("[v0] No access_log_id found in localStorage")
    }

    // Limpa o localStorage após chamar a API
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
    localStorage.removeItem("access_log_id")
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        signed: !!user,
        user,
        loading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  }

  return context
}
