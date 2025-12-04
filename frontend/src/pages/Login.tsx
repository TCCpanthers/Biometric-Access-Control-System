import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/services/api';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export default function Login() {
  const [email, setEmail] = useState('admin@etec01.com.br');
  const [password, setPassword] = useState('123456789abcD$');
  const [loading, setLoading] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn, signed } = useAuth();

  // Redireciona se já estiver autenticado
  useEffect(() => {
    if (signed) {
      navigate('/dashboard', { replace: true });
    }
  }, [signed, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signIn(email, password);
      
      toast({
        title: 'Login realizado!',
        description: 'Bem-vindo ao sistema.',
      });
      
      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      toast({
        title: 'Erro ao fazer login',
        description: error.message || 'Erro desconhecido ao fazer login',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sistema de Acesso</CardTitle>
          <CardDescription>FATEC/ETEC - Controle Biométrico</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
            <div className="flex justify-end">
              <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
                <DialogTrigger asChild>
                  <Button type="button" variant="ghost" className="mt-2 px-0 text-sm">
                    Esqueci minha senha
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Esqueci minha senha</DialogTitle>
                    <DialogDescription>Receba uma nova senha temporária por e-mail</DialogDescription>
                  </DialogHeader>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!forgotEmail) {
                        toast({ title: 'Informe o email', variant: 'destructive' });
                        return;
                      }
                      setForgotLoading(true);
                      try {
                        await api.post('/forgot-password', { email: forgotEmail });
                        toast({ title: 'Senha temporária enviada para seu email' });
                        setForgotEmail('');
                        setForgotOpen(false);
                      } catch (error: any) {
                        const msg = error?.response?.data?.message || 'Falha ao enviar senha temporária';
                        toast({ title: msg, variant: 'destructive' });
                      } finally {
                        setForgotLoading(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="forgot_email">Email</Label>
                      <Input
                        id="forgot_email"
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={forgotLoading}>
                      {forgotLoading ? 'Enviando...' : 'Enviar senha temporária'}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
