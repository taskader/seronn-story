import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface IconChipProps {
  /**
   * Icon to display
   */
  icon: LucideIcon;
  
  /**
   * Label text
   */
  label: string;
  
  /**
   * Optional count/badge
   */
  count?: string | number;
  
  /**
   * Visual variant
   */
  variant?: 'default' | 'cyan' | 'success' | 'warning' | 'danger';
  
  /**
   * Size variant
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Click handler (makes chip interactive)
   */
  onClick?: () => void;
  
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Icon Chip (Contained)
 * 
 * Used for: Tags, categories, status indicators, quick stats
 * Pattern: Icon + Label + Optional Count
 * 
 * Examples:
 * - Category tags: "AI Processing", "Live Tournament", "Content Factory"
 * - Status: "Active", "Pending", "Completed"
 * - Stats: "16 FTEs", "53% Savings", "$2.16M"
 */
export function IconChip({
  icon: Icon,
  label,
  count,
  variant = 'default',
  size = 'md',
  onClick,
  className = ''
}: IconChipProps) {
  const variantClasses = {
    default: 'bg-white/5 border-white/20 text-white/80',
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    success: 'bg-green-500/10 border-green-500/30 text-green-400',
    warning: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
    danger: 'bg-red-500/10 border-red-500/30 text-red-400'
  };
  
  const sizeClasses = {
    sm: {
      container: 'px-2 py-1 gap-1 text-xs',
      icon: 12,
      badge: 'px-1.5 text-[10px]'
    },
    md: {
      container: 'px-3 py-1.5 gap-2 text-sm',
      icon: 14,
      badge: 'px-2 text-xs'
    },
    lg: {
      container: 'px-4 py-2 gap-2 text-base',
      icon: 16,
      badge: 'px-2.5 text-sm'
    }
  };
  
  const hoverClasses = onClick 
    ? 'hover:bg-opacity-20 hover:border-opacity-40 cursor-pointer transition-all' 
    : '';
  
  const Component = onClick ? 'button' : 'div';
  
  return (
    <Component
      onClick={onClick}
      className={`
        inline-flex items-center border rounded-full
        ${variantClasses[variant]}
        ${sizeClasses[size].container}
        ${hoverClasses}
        ${className}
      `}
    >
      <Icon size={sizeClasses[size].icon} />
      <span>{label}</span>
      {count !== undefined && (
        <span className={`
          ${sizeClasses[size].badge}
          bg-white/10 rounded-full
        `}>
          {count}
        </span>
      )}
    </Component>
  );
}
