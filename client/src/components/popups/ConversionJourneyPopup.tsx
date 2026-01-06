import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Eye, User, ShieldCheck, Trophy, Gift, Award, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

interface ConversionJourneyPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const journeyStages = [
  { 
    icon: Eye, 
    stage: 'Viewer', 
    description: 'Discovers content on social platforms',
    conversion: '100%'
  },
  { 
    icon: User, 
    stage: 'User', 
    description: 'Creates account on dashboard',
    conversion: '12%'
  },
  { 
    icon: ShieldCheck, 
    stage: 'Verified', 
    description: 'Completes identity verification',
    conversion: '8%'
  },
  { 
    icon: Trophy, 
    stage: 'Player', 
    description: 'Enters first tournament',
    conversion: '5%'
  }
];

const rewards = [
  { icon: Gift, label: 'Welcome Bonus', value: 'Starter rewards pack' },
  { icon: Award, label: 'Custom Avatar', value: 'Personalized profile' },
  { icon: CreditCard, label: 'Social Card', value: 'Shareable achievement card' }
];

export function ConversionJourneyPopup({ open, onOpenChange }: ConversionJourneyPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black/95 border-cyan-500/30 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white font-display text-xl">Conversion Journey</DialogTitle>
          <DialogDescription className="text-white/50">
            User progression from viewer to active player
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4">
          <div className="relative">
            {journeyStages.map((stage, index) => {
              const Icon = stage.icon;
              const isLast = index === journeyStages.length - 1;
              
              return (
                <div key={index} className="relative flex items-start gap-4 pb-6">
                  {!isLast && (
                    <div className="absolute left-5 top-10 w-0.5 h-full bg-gradient-to-b from-cyan-500/50 to-transparent" />
                  )}
                  
                  <motion.div 
                    className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 z-10"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </motion.div>
                  
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-white font-medium">{stage.stage}</h4>
                      <span className="text-cyan-400 text-xs font-mono">{stage.conversion}</span>
                    </div>
                    <p className="text-white/50 text-sm">{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="mt-2 pt-4 border-t border-white/10">
          <h5 className="text-white/60 text-xs font-mono mb-3">PLAYER REWARDS</h5>
          <div className="grid grid-cols-3 gap-2">
            {rewards.map((reward, index) => {
              const Icon = reward.icon;
              return (
                <div 
                  key={index}
                  className="bg-white/5 rounded-lg p-3 text-center"
                >
                  <Icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <div className="text-white/80 text-xs font-medium">{reward.label}</div>
                  <div className="text-white/40 text-xs">{reward.value}</div>
                </div>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
