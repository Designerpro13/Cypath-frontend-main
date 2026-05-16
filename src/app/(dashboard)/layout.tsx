

import { PageTransitionWrapper } from '@/components/animations/page-transition-wrapper';
import {
  DashboardLayout,
  DashboardNav,
  DashboardNavMain,
  DashboardNavLink,
  DashboardNavFooter,
  SidebarMenu,
  SidebarGroup,
  SidebarGroupLabel,
} from './dashboard/components/dashboard-layout';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  FlaskConical,
  Gavel,
  LayoutDashboard,
  Settings,
  Swords,
  User,
} from 'lucide-react';
import { UserNav } from './dashboard/components/user-nav';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AppDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen overflow-hidden">
      <PageTransitionWrapper>
        <SidebarProvider>
          <DashboardLayout>
            <DashboardNav>
              <DashboardNavMain className='space-y-4'>
                
                <SidebarMenu className="bg-card rounded-lg p-2">
                  <DashboardNavLink href="/dashboard">
                    <span>
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </span>
                  </DashboardNavLink>
                  <DashboardNavLink href="/dashboard/profile">
                    <span>
                      <User className="h-4 w-4" />
                      Profile
                    </span>
                  </DashboardNavLink>
                </SidebarMenu>

                <SidebarGroup>
                  <SidebarGroupLabel>
                    <BookOpen className="h-4 w-4" /> Reference Library
                  </SidebarGroupLabel>
                  <SidebarMenu className="bg-card rounded-lg p-2">
                    <DashboardNavLink href="/laws">
                      <span>
                        <Gavel className="h-4 w-4" />
                        Laws
                      </span>
                    </DashboardNavLink>
                    <DashboardNavLink href="/case-studies">
                      <span>
                        <FileText className="h-4 w-4" />
                        Case Studies
                      </span>
                    </DashboardNavLink>
                    <DashboardNavLink href="/resources">
                      <span>
                        <BookOpen className="h-4 w-4" />
                        Resources
                      </span>
                    </DashboardNavLink>
                  </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup>
                  <SidebarGroupLabel>
                    <FlaskConical className="h-4 w-4" />
                    Practice
                  </SidebarGroupLabel>
                  <SidebarMenu className="bg-card rounded-lg p-2">
                    <DashboardNavLink href="/playground">
                      <span>
                        <FlaskConical className="h-4 w-4" />
                        Playground
                      </span>
                    </DashboardNavLink>
                  </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup>
                  <SidebarGroupLabel>
                    <Swords className="h-4 w-4" />
                    Competitions
                  </SidebarGroupLabel>
                  <SidebarMenu className="bg-card rounded-lg p-2">
                    <DashboardNavLink href="/compete">
                      <span>
                        <Swords className="h-4 w-4" />
                        CTFs
                      </span>
                    </DashboardNavLink>
                  </SidebarMenu>
                </SidebarGroup>
              </DashboardNavMain>

              <DashboardNavFooter>
                <DashboardNavLink href="/dashboard/settings">
                  <span>
                    <Settings className="h-4 w-4" />
                    Settings
                  </span>
                </DashboardNavLink>
                <UserNav />
              </DashboardNavFooter>
            </DashboardNav>
            {children}
          </DashboardLayout>
        </SidebarProvider>
      </PageTransitionWrapper>
    </div>
  );
}
