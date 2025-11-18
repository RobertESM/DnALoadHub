import { Switch, Route } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import NotFound from "@/pages/not-found";
import Inicio from "@/pages/inicio";
import Proyectos from "@/pages/proyectos";
import Historico from "@/pages/historico";
import Administracion from "@/pages/administracion";

function Router({ userRole }: { userRole: "admin" | "uploader" | "auditor" }) {
  return (
    <Switch>
      <Route path="/" component={Inicio} />
      <Route path="/proyectos" component={Proyectos} />
      <Route path="/historico" component={Historico} />
      {userRole === "admin" && <Route path="/administracion" component={Administracion} />}
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  // todo: remove mock functionality - This simulates role selection for prototype
  const [userRole, setUserRole] = useState<"admin" | "uploader" | "auditor">("admin");

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full overflow-hidden">
            <AppSidebar userRole={userRole} />
            <div className="flex flex-col flex-1 min-w-0">
              <header className="flex items-center justify-between px-6 py-4 border-b bg-background sticky top-0 z-10">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="flex items-center gap-4">
                  {/* todo: remove mock functionality - Role selector for prototype */}
                  <div className="flex items-center gap-2">
                    <Label className="text-xs font-semibold uppercase tracking-wider">Simular Rol:</Label>
                    <Select value={userRole} onValueChange={(value: any) => setUserRole(value)}>
                      <SelectTrigger className="w-32" data-testid="select-role-simulator">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="uploader">Uploader</SelectItem>
                        <SelectItem value="auditor">Auditor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-1 overflow-auto p-8">
                <div className="max-w-7xl mx-auto">
                  <Router userRole={userRole} />
                </div>
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
