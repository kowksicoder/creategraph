import { Home, BarChart3, Wrench, User, ChevronDown, Rocket, TrendingUp, Award } from "lucide-react";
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
];

const dashboardSections = [
  {
    title: "Creator Economy",
    icon: BarChart3,
    items: [
      { title: "Every1.fun", logo: "/e1-logo.png", url: "/dashboards/every1" },
      { title: "Farcaster", logo: "/farcaster.png", url: "/dashboards/farcaster" },
      { title: "Base", logo: "/base-logo.png", url: "/dashboards/base" },
      { title: "Zora", logo: "/zora.png", url: "/dashboards/zora" },
      { title: "Clanker", logo: "https://www.clanker.world/favicon.ico", url: "/dashboards/clanker" },
      { title: "Pumpfun", logo: "https://pump.fun/_next/static/media/icon.0b0bcb62.png", url: "/dashboards/pumpfun" },
    ],
  },
  {
    title: "Public Goods",
    icon: BarChart3,
    items: [
      { title: "Karma GAP", logo: "/f1b92420-d56e-4049-b9b9-d29555229bb3.jpg", url: "/dashboards/karma-gap" },
      { title: "Gitcoin grants", logo: "/gitcoingrant.png", url: "/dashboards/gitcoin" },
    ],
  },
];

const bottomMenuItems = [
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

export function AppSidebar({ onSectionChange }: { onSectionChange?: (section: string) => void }) {
  const [location] = useLocation();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Creator Economy": true,
    "Public Goods": true,
  });

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Sidebar data-testid="sidebar-main" className="border-r bg-[#1a2332] [&_[data-sidebar=content]]:overflow-y-auto [&_[data-sidebar=content]]:scrollbar-hide">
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
                              onClick={() => {
                                const sectionMap: Record<string, string> = {
                                  'Every1.fun': 'every1',
                                  'Zora': 'zora',
                                  'Base': 'base',
                                  'Farcaster': 'farcaster',
                                  'Clanker': 'clanker',
                                  'Pumpfun': 'pumpfun',
                                  'Karma GAP': 'karma-gap',
                                  'Gitcoin': 'gitcoin'
                                };
                                const section = sectionMap[item.title];
                                if (section && onSectionChange) {
                                  onSectionChange(section);
                                }
                              }}
                              className="text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                            >
                              <img src={item.logo} alt={item.title} className="h-4 w-4 rounded-sm" />
                              <span>{item.title}</span>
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
        <SidebarMenu>
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={location === item.url}
                className="h-12 text-base text-gray-300 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground hover:bg-white/5"
              >
                <a href={item.url}>
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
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