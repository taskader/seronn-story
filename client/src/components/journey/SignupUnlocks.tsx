import React from 'react';
import { MessageSquare, UserPlus, Trophy, AtSign, User, Unlock } from 'lucide-react';

const benefits = [
  {
    id: 'comments',
    icon: MessageSquare,
    label: 'Post Comments',
    description: 'React and engage'
  },
  {
    id: 'follow',
    icon: UserPlus,
    label: 'Follow Players',
    description: 'Track top traders'
  },
  {
    id: 'rewards',
    icon: Trophy,
    label: 'Earn Reward Points',
    description: 'Build reputation'
  },
  {
    id: 'username',
    icon: AtSign,
    label: 'Claim Username',
    description: 'Unique identity'
  },
  {
    id: 'avatar',
    icon: User,
    label: 'Create Avatar',
    description: 'Personalize profile'
  }
];

/**
 * SignupUnlocks - Visual showing what users get when they create an account
 * Features a clean unlock state indicator and 5 benefits in 2x3 grid
 */
export function SignupUnlocks() {
  return (
    <div className="space-y-6">
      {/* Unlock State Header */}
      <div className="flex items-center gap-4 pb-4 border-b border-emerald-500/30">
        <div className="relative">
          {/* Unlock icon with glow effect */}
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center">
            <Unlock size={24} className="text-white" />
          </div>
          {/* Subtle pulse ring */}
          <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20" />
        </div>
        <div className="flex-1">
          <div className="text-emerald-400 text-sm font-medium mb-1">Account Created</div>
          <div className="text-white/60 text-xs">5 features unlocked instantly</div>
        </div>
      </div>

      {/* Benefits Grid (2 columns, responsive) */}
      <div className="grid grid-cols-2 gap-3">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <div
              key={benefit.id}
              className="group relative bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4 hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all cursor-default"
            >
              {/* Icon */}
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center justify-center mb-3 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/50 transition-all">
                <Icon size={18} className="text-emerald-400" />
              </div>
              
              {/* Label */}
              <div className="text-white text-sm font-medium mb-1">
                {benefit.label}
              </div>
              
              {/* Description */}
              <div className="text-white/50 text-xs">
                {benefit.description}
              </div>

              {/* Subtle checkmark indicator */}
              <div className="absolute top-3 right-3 w-4 h-4 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}