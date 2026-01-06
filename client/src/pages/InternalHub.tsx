import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Users, DollarSign, FileText, Target, Radio, LogOut } from 'lucide-react';
import { useAccess } from '@/context/AccessContext';

const INTERNAL_SECTIONS = [
  { 
    href: '/internal/engine', 
    label: 'Content Engine', 
    description: 'Autonomous content production pipeline, employee offset, and distribution mechanics',
    icon: Settings
  },
  { 
    href: '/internal/onboarding', 
    label: 'Conversion Funnel', 
    description: 'Viewer to User to Verified to Player to Partner Customer journey',
    icon: Users
  },
  { 
    href: '/internal/sponsorship', 
    label: 'Sponsorship Inventory', 
    description: 'Broadcast, platform, podcast, social, and character inventory map',
    icon: Radio
  },
  { 
    href: '/internal/roi', 
    label: 'ROI Calculators', 
    description: 'Employee offset, sponsorship offsets, and acquisition value projections',
    icon: DollarSign
  },
  { 
    href: '/internal/terms', 
    label: 'Partnership Terms', 
    description: 'Payment schedule, QAE definitions, sponsorship model, and buyout options',
    icon: FileText
  },
];

export default function InternalHub() {
  const { revokeAccess } = useAccess();

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold" data-testid="text-internal-title">Partner Materials</h1>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={revokeAccess}
              className="text-white/40 hover:text-white"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Exit
            </Button>
          </div>
          <p className="text-white/60 max-w-2xl">
            Deep-dive materials for partnership evaluation. These pages contain detailed information about the Dayrade platform, commercial structure, and integration mechanics.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {INTERNAL_SECTIONS.map((section, index) => (
            <motion.div
              key={section.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={section.href}>
                <Card 
                  className="bg-white/5 border-white/10 hover-elevate cursor-pointer h-full"
                  data-testid={`card-internal-${section.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <CardHeader className="flex flex-row items-center gap-3 pb-2">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center">
                      <section.icon className="h-5 w-5 text-cyan-400" />
                    </div>
                    <CardTitle className="text-white text-lg">{section.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/60 text-sm">{section.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-12 p-6 bg-white/5 rounded-lg border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-white mb-2">Ready to Discuss?</h3>
          <p className="text-white/60 text-sm mb-4">
            After reviewing these materials, schedule a call to discuss pricing, customization, and implementation timeline.
          </p>
          <Link href="/apply">
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-black">
              Schedule Discussion
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
