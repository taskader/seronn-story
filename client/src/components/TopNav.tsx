import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'Overview' },
  { href: '/engine', label: 'Engine' },
  { href: '/funnel', label: 'Funnel' },
  { href: '/league', label: 'League' },
  { href: '/roi', label: 'ROI' },
  { href: '/terms', label: 'Terms' },
];

export function TopNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <span className="text-xl font-display font-bold text-white tracking-tight">DAYRADE</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'text-white/60 font-mono text-xs uppercase tracking-wider',
                    location === link.href && 'text-cyan-400 bg-cyan-400/10'
                  )}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          <Link href="/apply">
            <Button 
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold"
              data-testid="button-request-access"
            >
              Request Access
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
