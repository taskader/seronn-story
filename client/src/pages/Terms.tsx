import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Check, ArrowRight, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'wouter';

const TERMS_SECTIONS = [
  {
    title: 'Commercial Structure',
    items: [
      'Upfront mobilization fee covers initial infrastructure and go-live preparation',
      'Monthly managed operations fee for ongoing autonomous pipeline',
      'Performance component tied to qualified acquisition events',
      'Go-live milestone bonus upon successful launch'
    ]
  },
  {
    title: 'Sponsorship Revenue',
    items: [
      'Partner receives primary brand lane across all inventory',
      'Co-sponsor revenue split: 70% to partner, 30% to Seronn',
      'Partner approval required for all co-sponsors',
      'Exclusive ad-free package available with price uplift'
    ]
  },
  {
    title: 'Buyout Option',
    items: [
      'Available after year 3 of partnership',
      'Formula: 3.0x-4.0x trailing twelve month fees paid',
      'Minimum: remaining contract value or 2x annual fixed fee',
      'Includes code, brand assets, and operational playbooks'
    ]
  },
  {
    title: 'Compliance & Support',
    items: [
      'Human-in-the-loop approval for outbound media',
      'Dedicated partner success manager',
      'Brand safety guarantees built into pipeline',
      'Full term sheet available in Partner Vault'
    ]
  }
];

export default function Terms() {
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    const unlocked = localStorage.getItem('termsUnlocked') === 'true';
    setIsUnlocked(unlocked);
    if (!unlocked) {
      const timer = setTimeout(() => navigate('/'), 100);
      return () => clearTimeout(timer);
    }
  }, [navigate]);

  if (isUnlocked === null) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white/60">Loading...</div>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <Lock className="w-16 h-16 text-white/40 mx-auto mb-6" />
          <h1 className="text-2xl font-display font-bold text-white mb-4">Terms Locked</h1>
          <p className="text-white/60 mb-6">Complete the full landing page walkthrough to unlock access to partnership terms.</p>
          <Link href="/">
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-black" data-testid="button-back-to-landing">
              Go to Landing Page
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24 pb-16 font-body">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="w-full h-full opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight">
            COMMERCIAL TERMS
            <span className="block text-xl md:text-2xl font-mono font-normal text-cyan-400 mt-4 tracking-widest uppercase">
              Partnership Structure
            </span>
          </h1>
          <p className="text-white/40 max-w-lg mx-auto">
            Fair, transparent terms designed for mutual success. No hidden fees, no complex licensing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {TERMS_SECTIONS.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 p-6 h-full">
                <h2 className="text-xl font-display font-bold text-white mb-4">
                  {section.title}
                </h2>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span className="text-white/70 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="bg-cyan-500/10 border-cyan-500/30 p-8 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-4">
            Ready to Discuss Terms?
          </h2>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Request access to schedule a call with our partnerships team and receive a customized proposal.
          </p>
          <Link href="/apply">
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold" data-testid="button-terms-apply">
              Request Access
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </Card>

        <p className="text-white/30 text-xs text-center mt-8">
          Terms summary is illustrative. Specific terms negotiated based on partnership scope and volume.
        </p>
      </div>
    </div>
  );
}
