import axios from "axios"
import { toast } from "sonner"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:2077",
  timeout: 15000,
})

// Interceptor para adicionar o token automaticamente
api.interceptors.request.use(
  (config) => {
    document.dispatchEvent(new Event("global-loading-start"))
    const token = localStorage.getItem("access_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Interceptor para tratar erros de autenticação
api.interceptors.response.use(
  (response) => response,
  (error) => {
    document.dispatchEvent(new Event("global-loading-stop"))
    const status = error.response?.status
    const message =
      error.response?.data?.error || error.response?.data?.message || "Erro inesperado"

    if (status === 401) {
      // Remove tokens e redireciona para login
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")

      // Evita loop de redirecionamento
      if (window.location.pathname !== "/login") {
        window.location.replace("/login")
      }
      toast.error("Sessão expirada. Faça login novamente.")
    } else if (status === 403) {
      toast.error("Acesso negado")
    } else if (status === 400) {
      toast.error(`Erro de validação: ${message}`)
    } else if (status >= 500) {
      toast.error("Erro no servidor. Tente novamente mais tarde.")
    } else {
      toast.error(message)
    }
    return Promise.reject(error)
  },
)
