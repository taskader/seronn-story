import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Bot, Check } from 'lucide-react';

interface EmployeeOffsetPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const automatedRoles = [
  { role: 'Video Producers', savings: '$85K/yr', count: 2 },
  { role: 'Video Editors', savings: '$65K/yr', count: 3 },
  { role: 'Social Media Managers', savings: '$55K/yr', count: 2 },
  { role: 'Content Researchers', savings: '$50K/yr', count: 1 },
  { role: 'Community Support', savings: '$45K/yr', count: 2 },
  { role: 'Graphic Designers', savings: '$60K/yr', count: 1 },
  { role: 'Admin Coordinators', savings: '$40K/yr', count: 1 }
];

export function EmployeeOffsetPopup({ open, onOpenChange }: EmployeeOffsetPopupProps) {
  const totalSavings = automatedRoles.reduce((sum, r) => {
    const value = parseInt(r.savings.replace(/\$|K|\/yr/g, '')) * 1000 * r.count;
    return sum + value;
  }, 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black/95 border-cyan-500/30 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white font-display text-xl">Employee Offset Analysis</DialogTitle>
          <DialogDescription className="text-white/50">
            Roles automated by AI-powered content production
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-2 mt-4">
          {automatedRoles.map((item, index) => (
            <div 
              key={index}
              className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-green-400" />
                </div>
                <span className="text-white/80 text-sm">{item.role}</span>
                {item.count > 1 && (
                  <span className="text-white/40 text-xs">x{item.count}</span>
                )}
              </div>
              <span className="text-cyan-400 text-sm font-mono">{item.savings}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-cyan-400" />
              <span className="text-white/60 text-sm">Total Annual Offset</span>
            </div>
            <span className="text-green-400 text-lg font-display font-bold">
              ${(totalSavings / 1000).toFixed(0)}K+
            </span>
          </div>
          <p className="text-white/30 text-xs mt-2 text-center font-mono">
            Based on US market salary averages
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
