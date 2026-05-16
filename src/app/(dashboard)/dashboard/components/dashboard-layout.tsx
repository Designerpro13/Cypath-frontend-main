

"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader as BaseSidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu as BaseSidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
  SidebarGroup as BaseSidebarGroup,
  SidebarGroupLabel as BaseSidebarGroupLabel,
} from "@/components/ui/sidebar";
import { SheetHeader as RadixSheetHeader, SheetTitle } from "@/components/ui/sheet";


export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex h-screen">
        {children}
      </div>
  );
}

export function DashboardNav({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-64 border-r border-border/80 flex flex-col h-full">
        {children}
    </div>
  );
}

export function PageHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("flex justify-center p-4")}>
      {children}
    </div>
  );
}

export function PageHeaderTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h1
      className={cn(
        "text-2xl font-bold text-primary"
      )}
    >
      {children}
    </h1>
  );
}

export function DashboardNavContent({ children }: { children: React.ReactNode }) {
  return <SidebarContent>{children}</SidebarContent>;
}

export function DashboardNavMain({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <SidebarContent className={cn("flex-1 space-y-4 p-2", className)}>
      {children}
    </SidebarContent>
  );
}

export function DashboardNavFooter({ children }: { children: React.ReactNode }) {
  return <SidebarFooter>{children}</SidebarFooter>;
}

export function DashboardNavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = active || pathname === href;

  return (
    <SidebarMenuItem>
      <Link href={href}>
        <SidebarMenuButton isActive={isActive}>{children}</SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  );
}

export function SidebarMenu({ children, className }: { children: React.ReactNode, className?: string }) {
    return <BaseSidebarMenu className={cn("p-0", className)}>{children}</BaseSidebarMenu>
}

export function SidebarGroup({ children, className }: { children: React.ReactNode, className?: string }) {
    return <BaseSidebarGroup className={cn("space-y-1", className)}>{children}</BaseSidebarGroup>
}

export function SidebarGroupLabel({ children, className }: { children: React.ReactNode, className?: string }) {
    return <BaseSidebarGroupLabel className={cn("uppercase text-xs text-muted-foreground/80 tracking-wider px-2 flex items-center gap-2", className)}>{children}</BaseSidebarGroupLabel>
}

export function DashboardMain({ children }: { children: React.ReactNode }) {
  return (
    <main className="p-4 md:p-8 flex-1 overflow-y-auto bg-secondary/10 flex flex-col">
      {children}
    </main>
  );
}

export function DashboardHeader({ children }: { children: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between mb-8">
      {children}
    </header>
  );
}

export function DashboardHeaderTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return <h2 className="text-3xl font-bold">{children}</h2>;
}

export function DashboardHeaderNav({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2">{children}</div>;
}
