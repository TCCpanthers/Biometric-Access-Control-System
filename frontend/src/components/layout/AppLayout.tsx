import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { AppSidebar } from './AppSidebar';
import { Header } from './Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import FingerprintLoader from '@/components/visual/FingerprintLoader';
import GlobalLoadingIndicator from '@/components/visual/GlobalLoadingIndicator';
import ActionSuccess from '@/components/visual/ActionSuccess';

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signed, loading } = useAuth();

  useEffect(() => {
    if (!loading && !signed) {
      navigate('/login', { replace: true });
    }
  }, [signed, loading, navigate]);

  if (loading) {
    return <FingerprintLoader text="Verificando identidade..." />
  }

  if (!signed) {
    return null;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 bg-background overflow-auto">
            <div key={location.pathname} className="page-enter">
              <Outlet />
            </div>
          </main>
          <GlobalLoadingIndicator />
          <ActionSuccess />
        </div>
      </div>
    </SidebarProvider>
  );
}
