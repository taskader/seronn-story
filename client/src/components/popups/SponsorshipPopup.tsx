import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Monitor, Radio, Smartphone } from 'lucide-react';

interface SponsorshipPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const inventoryItems = [
  {
    icon: Monitor,
    title: 'Dashboard Placements',
    description: 'Premium banner positions, interstitial takeovers, and branded tournament sections',
    metrics: '2.4M monthly impressions'
  },
  {
    icon: Smartphone,
    title: 'Social Distribution',
    description: 'Sponsored content across 12 platforms with native integration',
    metrics: '18M monthly reach'
  },
  {
    icon: Radio,
    title: 'Podcast Network',
    description: 'Pre-roll, mid-roll, and host-read sponsorships across multilingual shows',
    metrics: '340K monthly listeners'
  }
];

export function SponsorshipPopup({ open, onOpenChange }: SponsorshipPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black/95 border-cyan-500/30 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white font-display text-xl">Sponsorship Inventory</DialogTitle>
          <DialogDescription className="text-white/50">
            Premium placement opportunities across our content network
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          {inventoryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="bg-white/5 border border-white/10 rounded-lg p-4 hover-elevate"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium mb-1">{item.title}</h4>
                    <p className="text-white/50 text-sm mb-2">{item.description}</p>
                    <span className="text-cyan-400 text-xs font-mono">{item.metrics}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-white/40 text-xs text-center font-mono">
            Contact sales for custom sponsorship packages
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
