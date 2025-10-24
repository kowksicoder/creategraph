import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/lib/theme-provider";
import Home from "@/pages/home";
import Metrics from "@/pages/metrics";
import Tools from "@/pages/tools";
import Dashboards from "@/pages/dashboards";
import NotFound from "@/pages/not-found";

function Router({ onSectionChange }: { onSectionChange: (section: string) => void }) {
  return (
    <Switch>
      <Route path="/">
        {() => <Home onSectionChange={onSectionChange} />}
      </Route>
      <Route path="/metrics" component={Metrics} />
      <Route path="/tools" component={Tools} />
      <Route path="/dashboards" component={Dashboards} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setLocation("/");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar onSectionChange={handleSectionChange} />
              <div className="flex flex-col flex-1 overflow-hidden">
                <header className="flex items-center justify-between px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
                  <div className="flex items-center gap-4">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        CreatorsGraph
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative w-64">
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                      Login
                    </button>
                  </div>
                </header>
                <main className="flex-1 overflow-auto">
                  <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Router onSectionChange={handleSectionChange} />
                  </div>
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
