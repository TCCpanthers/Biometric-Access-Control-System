import {
  Home,
  Users,
  GraduationCap,
  Briefcase,
  UserCheck,
  Building2,
  Fingerprint,
  FileText,
  Globe,
  Settings,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

const menuItems = [
  {
    title: 'Principal',
    items: [
      { title: 'Dashboard', icon: Home, url: '/dashboard' },
    ],
  },
  {
    title: 'Gestão',
    items: [
      { title: 'Pessoas', icon: Users, url: '/people' },
      { title: 'Alunos', icon: GraduationCap, url: '/students' },
      { title: 'Funcionários', icon: Briefcase, url: '/employees' },
      { title: 'Professores', icon: UserCheck, url: '/teachers' },
      { title: 'Visitantes', icon: Users, url: '/visitors' },
      { title: 'Unidades', icon: Building2, url: '/units' },
    ],
  },
  {
    title: 'Biometria & Logs',
    items: [
      { title: 'Biometrias', icon: Fingerprint, url: '/biometrics' },
      { title: 'Cadastrar Biometria', icon: Fingerprint, url: '/biometrics/register' },
      { title: 'Logs Biométricos', icon: FileText, url: '/logs/biometric' },
      { title: 'Logs Web', icon: Globe, url: '/logs/web' },
    ],
  },
  {
    title: 'Sistema',
    items: [
      { title: 'Configurações', icon: Settings, url: '/settings' },
    ],
  },
  {
    title: 'Informações',
    items: [
      { title: 'Sobre', icon: Users, url: '/about' },
      { title: 'Recursos', icon: FileText, url: '/features' },
      { title: 'Perfil', icon: UserCheck, url: '/profile' },
      { title: 'Contato', icon: Globe, url: '/contact' },
      { title: 'FAQ', icon: FileText, url: '/faq' },
      { title: 'Blog', icon: FileText, url: '/blog' },
    ],
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarContent>
        <div className="p-6">
          <h2 className="heading-lg">Sistema de Acesso</h2>
          <p className="section-description">FATEC/ETEC</p>
        </div>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={location.pathname === item.url}
                    >
                      <Link to={item.url}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
