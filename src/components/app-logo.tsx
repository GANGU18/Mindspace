import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-foreground", className)}>
      <BrainCircuit className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline">Student MindSpace</span>
    </Link>
  );
}
