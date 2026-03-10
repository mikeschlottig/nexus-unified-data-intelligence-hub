import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CommandPalette } from "@/components/CommandPalette";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  contentClassName?: string;
};
export function AppLayout({ children, container = false, className, contentClassName }: AppLayoutProps): JSX.Element {
  const { isOpen, setIsOpen, toggle } = useCommandPalette();
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <SidebarInset className={className}>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/60 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
          </div>
          <div className="flex flex-1 items-center justify-center sm:justify-start max-w-md">
            <Button
              variant="outline"
              className="relative w-full justify-start text-sm text-muted-foreground bg-secondary/50 border-none sm:pr-12 hover:bg-secondary"
              onClick={toggle}
            >
              <Search className="mr-2 h-4 w-4" />
              <span className="hidden lg:inline-flex">Search Nexus...</span>
              <span className="inline-flex lg:hidden">Search...</span>
              <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle className="relative top-0 right-0 h-9 w-9" />
            <div className="hidden sm:flex h-9 w-9 rounded-full bg-indigo-600/10 items-center justify-center border border-indigo-600/20">
              <span className="text-xs font-bold text-indigo-600">AD</span>
            </div>
          </div>
        </header>
        <CommandPalette open={isOpen} onOpenChange={setIsOpen} />
        {container ? (
          <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12" + (contentClassName ? ` ${contentClassName}` : "")}>
            {children}
          </div>
        ) : (
          children
        )}
      </SidebarInset>
    </SidebarProvider>
  );
}