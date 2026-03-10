import React from "react";
import { 
  LayoutDashboard, 
  Database, 
  UploadCloud, 
  Bot, 
  FileText, 
  Settings, 
  User,
  Search,
  ChevronRight
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
  SidebarInput,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  const navItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/" },
    { title: "Data Explorer", icon: Database, path: "/explorer" },
    { title: "Ingestion Center", icon: UploadCloud, path: "/ingestion" },
    { title: "AI Assistant", icon: Bot, path: "/ai" },
  ];
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-4">
        <div className="flex items-center gap-3 w-full">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Database className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Nexus Intel</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2">
        <div className="px-2 mb-4">
          <SidebarInput placeholder="Search data..." className="bg-secondary/50 border-none" />
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-2xs font-bold uppercase tracking-wider text-muted-foreground/70">
            Navigation
          </SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton 
                  asChild 
                  isActive={location.pathname === item.path}
                  className="transition-all duration-200"
                >
                  <Link to={item.path}>
                    <item.icon className="size-4" /> 
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator className="my-4 opacity-50" />
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-2xs font-bold uppercase tracking-wider text-muted-foreground/70">
            Analytics
          </SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={location.pathname === "/reports"}
              >
                <Link to="/reports">
                  <FileText className="size-4" />
                  <span>Reports</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={location.pathname === "/management"}
              >
                <Link to="/management">
                  <Settings className="size-4" />
                  <span>Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer group">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate">Alex Danvers</p>
            <p className="text-xs text-muted-foreground truncate">Admin Level 4</p>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}