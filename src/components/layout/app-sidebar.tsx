'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  LayoutDashboard,
  FileText,
  AlertTriangle,
  Settings,
  Star,
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { useApp } from '../providers/app-provider';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/logs', icon: FileText, label: 'Logs' },
  { href: '/dashboard/threats', icon: AlertTriangle, label: 'Threats' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings', requiredRole: 'Admin' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { hasPermission } = useApp();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Star className="size-5" />
          </div>
          <span className="font-headline text-lg font-semibold text-primary dark:text-primary-foreground">
            Nakshatra
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            if (item.requiredRole && !hasPermission(item.requiredRole)) {
              return null;
            }
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    as="a"
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
