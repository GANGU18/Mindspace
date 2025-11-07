'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CheckCircle, LayoutDashboard, MessageSquare, TestTube2, Users, Star, User, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppLogo } from './app-logo';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/chat', icon: MessageSquare, label: 'AI Support Chat' },
  { href: '/assessment', icon: TestTube2, label: 'Self-Assessment' },
  { href: '/booking', icon: CheckCircle, label: 'Book a Counselor' },
  { href: '/resources', icon: BookOpen, label: 'Resources' },
  { href: '/forum', icon: Users, label: 'Peer Forum' },
  { href: '/profile', icon: User, label: 'My Profile' },
  { href: '/settings', icon: Settings, label: 'Settings' },
  { href: '/pricing', icon: Star, label: 'Subscription' },
];

export function Sidebar() {
  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <AppLogo />
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarNav />
        </div>
      </div>
    </div>
  );
}

export function SidebarNav() {
    const pathname = usePathname();
    
    // Maintain a specific order
    const orderedNavItems = navItems.sort((a, b) => {
        const order = ['/dashboard', '/chat', '/assessment', '/booking', '/resources', '/forum', '/profile', '/settings', '/pricing'];
        return order.indexOf(a.href) - order.indexOf(b.href);
    });

    return (
        <nav className="grid items-start p-4 text-sm font-medium">
          {orderedNavItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-3 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10',
                {
                  'bg-primary/10 text-primary': pathname === href,
                }
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>
    )
}
