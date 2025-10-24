
import { Home, BarChart3, Wrench, User, ChevronDown, Palette, Layers, Radio, Briefcase, Rocket, GitBranch, Bitcoin } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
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
];

const dashboardSections = [
  {
    title: "Creator Economy",
    icon: BarChart3,
    items: [
      { title: "Zora", icon: Palette, url: "/dashboards/zora" },
      { title: "Base", icon: Layers, url: "/dashboards/base" },
      { title: "Farcaster", icon: Radio, url: "/dashboards/farcaster" },
      { title: "Clanker", icon: Briefcase, url: "/dashboards/clanker" },
      { title: "Pumpfun", icon: Rocket, url: "/dashboards/pumpfun" },
    ],
  },
  {
    title: "Public Goods",
    icon: BarChart3,
    items: [
      { title: "Karma GAP", icon: BarChart3, url: "/dashboards/karma-gap" },
      { title: "Gitcoin grants", icon: GitBranch, url: "/dashboards/gitcoin" },
    ],
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Creator Economy": true,
    "Public Goods": true,
  });

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Sidebar data-testid="sidebar-main" className="border-r bg-[#1a2332]">
      <SidebarHeader className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-primary-foreground/40" />
            </div>
          </div>
          <div className="text-xl font-bold text-white">CreatorsGraph</div>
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
                    className="h-12 text-base text-gray-300 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground hover:bg-white/5"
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
          <SidebarGroupLabel className="text-gray-400 uppercase text-xs tracking-wider px-4 py-2">
            Dashboards
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dashboardSections.map((section) => (
                <SidebarMenuItem key={section.title}>
                  <Collapsible
                    open={openSections[section.title]}
                    onOpenChange={() => toggleSection(section.title)}
                  >
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton className="h-11 text-white hover:bg-white/5">
                        <section.icon className="h-5 w-5" />
                        <span className="font-medium">{section.title}</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {section.items.map((item) => (
                          <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={location === item.url}
                              className="text-gray-400 hover:text-white hover:bg-white/5 data-[active=true]:text-white data-[active=true]:bg-white/10"
                            >
                              <a href={item.url}>
                                <item.icon className="h-4 w-4" />
                                <span>{item.title}</span>
                              </a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 space-y-2">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-white/5 hover:bg-white/10 border-white/10 text-white"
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
