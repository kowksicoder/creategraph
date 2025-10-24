
import { Home, BarChart3, Wrench, LayoutDashboard, User, ChevronDown } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const mainMenuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Metrics",
    url: "/metrics",
    icon: BarChart3,
  },
  {
    title: "Tools",
    url: "/tools",
    icon: Wrench,
  },
  {
    title: "Custom Dashboards",
    url: "/dashboards",
    icon: LayoutDashboard,
  },
];

const additionalSections = [
  {
    title: "Market Overview",
    items: [],
  },
  {
    title: "Yields",
    items: [],
  },
  {
    title: "Fees & Revenue",
    items: [],
  },
  {
    title: "Volume",
    items: [],
  },
  {
    title: "Stablecoins",
    items: [],
  },
  {
    title: "Airdrops",
    items: [],
  },
  {
    title: "Bridges",
    items: [],
  },
  {
    title: "ETFs",
    items: [],
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Sidebar data-testid="sidebar-main" className="border-r">
      <SidebarHeader className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-primary-foreground/40" />
            </div>
          </div>
          <div className="text-xl font-bold">CreatorsGraph</div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    className="h-12 text-base data-[active=true]:bg-primary data-[active=true]:text-primary-foreground hover:bg-primary/10"
                    data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <Collapsible defaultOpen className="group/collapsible">
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md px-4 py-2 text-sm hover:bg-accent">
              <span className="font-medium text-muted-foreground">Old Menu</span>
              <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {additionalSections.map((section) => (
                    <SidebarMenuItem key={section.title}>
                      <Collapsible
                        open={openSections[section.title]}
                        onOpenChange={() => toggleSection(section.title)}
                      >
                        <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md px-4 py-2 text-sm hover:bg-accent">
                          <span>{section.title}</span>
                          <ChevronDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                        {section.items.length > 0 && (
                          <CollapsibleContent>
                            <div className="pl-4">
                              {/* Submenu items would go here */}
                            </div>
                          </CollapsibleContent>
                        )}
                      </Collapsible>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 space-y-2">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-primary/10 hover:bg-primary/20 border-primary/20"
        >
          <User className="h-4 w-4" />
          <span>Sign In / Subscribe</span>
        </Button>
        <div className="flex justify-center">
          <ThemeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
