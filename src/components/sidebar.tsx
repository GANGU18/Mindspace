'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CheckCircle, LayoutDashboard, MessageSquare, TestTube2, Users, Star, User } from 'lucide-react';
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
    // Reorder nav items to place My Profile before Subscription
    const profileItem = navItems.find(item => item.href === '/profile');
    const pricingItem = navItems.find(item => item.href === '/pricing');
    const otherItems = navItems.filter(item => item.href !== '/profile' && item.href !== '/pricing');
    
    let orderedNavItems = otherItems;
    if (profileItem) {
        const forumIndex = orderedNavItems.findIndex(item => item.href === '/forum');
        if (forumIndex !== -1) {
            orderedNavItems.splice(forumIndex + 1, 0, profileItem);
        } else {
            orderedNavItems.push(profileItem);
        }
    }
    if (pricingItem) {
        orderedNavItems.push(pricingItem);
    }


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
