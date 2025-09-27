import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import ApplicantDashboard from "@/pages/applicant-dashboard";
import ProviderDashboard from "@/pages/provider-dashboard";
import { ApplicantForm } from "@/components/applicant-form";
import { ProviderForm } from "@/components/provider-form";

function Router() {
  const handleApplicantSubmit = (data: any) => {
    console.log('Applicant data submitted:', data)
    // todo: remove mock functionality - integrate with real API
    alert('Profile created successfully! Redirecting to dashboard...')
  }

  const handleProviderSubmit = (data: any) => {
    console.log('Provider data submitted:', data)
    // todo: remove mock functionality - integrate with real API
    alert('Internship posted successfully! Redirecting to dashboard...')
  }

  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/applicant">
        <ApplicantDashboard />
      </Route>
      <Route path="/provider">
        <ProviderDashboard />
      </Route>
      <Route path="/matches">
        <Dashboard />
      </Route>
      <Route path="/analytics">
        <Dashboard />
      </Route>
      <Route path="/settings">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Settings</h1>
          <p className="text-muted-foreground">Settings page coming soon...</p>
        </div>
      </Route>
      <Route path="/apply">
        <div className="p-6">
          <ApplicantForm 
            onSubmit={handleApplicantSubmit}
          />
        </div>
      </Route>
      <Route path="/post">
        <div className="p-6">
          <ProviderForm 
            onSubmit={handleProviderSubmit}
          />
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  // Custom sidebar width for AI platform
  const style = {
    "--sidebar-width": "16rem",       
    "--sidebar-width-icon": "3rem",   
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <header className="flex items-center justify-between p-3 border-b bg-card">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium">Xfactor AI Platform</div>
                    <ThemeToggle />
                  </div>
                </header>
                <main className="flex-1 overflow-auto bg-background">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}