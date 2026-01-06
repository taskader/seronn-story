import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings, Users, BarChart3, FileText, Mic } from 'lucide-react';

const INTERNAL_LINKS = [
  { href: '/', label: 'Overview', description: 'Platform introduction and capabilities', icon: FileText },
  { href: '/engine', label: 'Content Engine', description: 'Automated production pipeline', icon: Settings },
  { href: '/funnel', label: 'Tournament Funnel', description: 'Customer acquisition mechanics', icon: Users },
  { href: '/league', label: 'League System', description: 'Tournament structure and rewards', icon: BarChart3 },
  { href: '/roi', label: 'ROI Calculator', description: '5-pillar value projections', icon: BarChart3 },
  { href: '/terms', label: 'Partnership Terms', description: 'Commercial structure overview', icon: FileText },
  { href: '/apply', label: 'Access Request', description: 'Partner application form', icon: Mic },
];

export default function Internal() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-white/60 mb-4" data-testid="button-back-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Site
            </Button>
          </Link>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-internal-title">Internal Navigation</h1>
          <p className="text-white/60">Quick access to all site pages</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {INTERNAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <Card 
                className="bg-white/5 border-white/10 hover-elevate cursor-pointer h-full"
                data-testid={`card-internal-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <link.icon className="h-5 w-5 text-cyan-400" />
                  <CardTitle className="text-white text-lg">{link.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/60 text-sm">{link.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
