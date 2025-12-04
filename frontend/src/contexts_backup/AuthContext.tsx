import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '@/services/api';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
}

interface AuthContextData {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      // Valida o token ao carregar a aplicação
      api.get('/auth/me')
        .then(response => {
          setUser(response.data.user || response.data);
        })
        .catch(() => {
          // Token inválido, remove do localStorage
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const response = await api.post('/login', { email, password });
      
      const { access_token, accessToken, token, user: userData } = response.data;
      const finalToken = access_token || accessToken || token;
      
      if (!finalToken) {
        throw new Error('Token não recebido do servidor');
      }

      localStorage.setItem('access_token', finalToken);
      
      if (response.data.refresh_token || response.data.refreshToken) {
        localStorage.setItem('refresh_token', response.data.refresh_token || response.data.refreshToken);
      }

      // Se o servidor retornar os dados do usuário no login
      if (userData) {
        setUser(userData);
      } else {
        // Caso contrário, busca os dados do usuário
        const userResponse = await api.get('/auth/me');
        setUser(userResponse.data.user || userResponse.data);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer login');
    }
  };

  const signOut = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signOut,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
}
