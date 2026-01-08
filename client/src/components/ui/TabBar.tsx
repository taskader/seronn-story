import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface TabBarItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  badge?: string | number;
  disabled?: boolean;
}

export interface TabBarProps {
  /**
   * Array of tabs
   */
  tabs: TabBarItem[];
  
  /**
   * Currently active tab ID
   */
  activeTab: string;
  
  /**
   * Change handler
   */
  onTabChange: (tabId: string) => void;
  
  /**
   * Layout variant
   */
  variant?: 'default' | 'vault';
  
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Tab Bar
 * 
 * Used for: Vault navigation, multi-view interfaces
 * Pattern: Icon + Label + Optional Badge
 * 
 * Variants:
 * - default: Standard tab bar with underline indicator
 * - vault: Dark premium style with cyan accent for active state
 */
export function TabBar({
  tabs,
  activeTab,
  onTabChange,
  variant = 'default',
  className = ''
}: TabBarProps) {
  if (variant === 'vault') {
    return (
      <div className={`flex gap-2 bg-black/40 border border-white/10 rounded-lg p-1 ${className}`}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && onTabChange(tab.id)}
              disabled={tab.disabled}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-md transition-all duration-200 text-sm
                ${isActive 
                  ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30' 
                  : tab.disabled
                    ? 'text-white/30 cursor-not-allowed'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }
              `}
            >
              {Icon && <Icon size={16} />}
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`
                  px-2 py-0.5 rounded-full text-xs
                  ${isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-white/60'}
                `}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }
  
  // Default variant
  return (
    <div className={`flex border-b border-white/10 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={`
              flex items-center gap-2 px-6 py-4 text-sm transition-all duration-200
              border-b-2 -mb-px
              ${isActive 
                ? 'border-cyan-400 text-white' 
                : tab.disabled
                  ? 'border-transparent text-white/30 cursor-not-allowed'
                  : 'border-transparent text-white/60 hover:text-white hover:border-white/20'
              }
            `}
          >
            {Icon && <Icon size={16} />}
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="px-2 py-0.5 rounded-full text-xs bg-white/10 text-white/60">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
