import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { AppLayout } from "./components/layout/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PeopleList from "./pages/people/PeopleList";
import CreatePerson from "./pages/people/CreatePerson";
import StudentsList from "./pages/students/StudentsList";
import CreateStudent from "./pages/students/CreateStudent";
import EmployeesList from "./pages/employees/EmployeesList";
import CreateEmployee from "./pages/employees/CreateEmployee";
import TeachersList from "./pages/teachers/TeachersList";
import VisitorsList from "./pages/visitors/VisitorsList";
import CreateVisitor from "./pages/visitors/CreateVisitor";
import BiometricsList from "./pages/biometrics/BiometricsList";
import BiometricRegistration from "./pages/biometrics/BiometricRegistration";
import WebAccessLogs from "./pages/logs/WebAccessLogs";
import BiometricAccessLogs from "./pages/logs/BiometricAccessLogs";
import UnitsList from "./pages/units/UnitsList";
import CreateUnit from "./pages/units/CreateUnit";
import Settings from "./pages/settings/Settings";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "next-themes";
import About from "./pages/marketing/About";
import Features from "./pages/marketing/Features";
import Contact from "./pages/marketing/Contact";
import FAQ from "./pages/marketing/FAQ";
import Blog from "./pages/marketing/Blog";
import Profile from "./pages/profile/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<AppLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="people" element={<PeopleList />} />
                <Route path="people/create" element={<CreatePerson />} />
                <Route path="students" element={<StudentsList />} />
                <Route path="students/create" element={<CreateStudent />} />
                <Route path="employees" element={<EmployeesList />} />
                <Route path="employees/create" element={<CreateEmployee />} />
                <Route path="teachers" element={<TeachersList />} />
                <Route path="visitors" element={<VisitorsList />} />
                <Route path="visitors/create" element={<CreateVisitor />} />
                <Route path="biometrics" element={<BiometricsList />} />
                <Route path="biometrics/register" element={<BiometricRegistration />} />
                <Route path="logs/web" element={<WebAccessLogs />} />
                <Route path="logs/biometric" element={<BiometricAccessLogs />} />
                <Route path="units" element={<UnitsList />} />
                <Route path="units/create" element={<CreateUnit />} />
                <Route path="settings" element={<Settings />} />
                <Route path="about" element={<About />} />
                <Route path="features" element={<Features />} />
                <Route path="contact" element={<Contact />} />
                <Route path="faq" element={<FAQ />} />
                <Route path="blog" element={<Blog />} />
                <Route path="profile" element={<Profile />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
