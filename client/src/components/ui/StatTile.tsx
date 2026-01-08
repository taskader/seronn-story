import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface StatTileProps {
  /**
   * Large metric value (e.g., "$2.16M", "53%", "16 FTEs")
   */
  value: string;
  
  /**
   * Label describing the metric
   */
  label: string;
  
  /**
   * Optional icon
   */
  icon?: LucideIcon;
  
  /**
   * Optional description/context below label
   */
  description?: string;
  
  /**
   * Accent color variant
   */
  variant?: 'default' | 'cyan' | 'red' | 'green';
  
  /**
   * Size variant
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Stat Tile
 * 
 * Used for: Displaying key metrics and statistics
 * Pattern: [Icon] → Value (large) → Label → Description
 * 
 * Examples:
 * - Value: "$2.16M" | Label: "Year 1 Total Contract Value"
 * - Value: "53%" | Label: "First Year Savings"
 * - Value: "16 FTEs" | Label: "Replaced by automation"
 */
export function StatTile({
  value,
  label,
  icon: Icon,
  description,
  variant = 'default',
  size = 'md',
  className = ''
}: StatTileProps) {
  const variantClasses = {
    default: 'border-white/20 text-white',
    cyan: 'border-cyan-400/30 text-cyan-400 bg-cyan-400/5',
    red: 'border-red-500/30 text-red-400 bg-red-500/5',
    green: 'border-green-500/30 text-green-400 bg-green-500/5'
  };
  
  const sizeClasses = {
    sm: {
      value: 'text-3xl',
      label: 'text-sm',
      padding: 'p-4'
    },
    md: {
      value: 'text-4xl',
      label: 'text-base',
      padding: 'p-6'
    },
    lg: {
      value: 'text-5xl',
      label: 'text-lg',
      padding: 'p-8'
    }
  };
  
  return (
    <div 
      className={`
        bg-white/5 border rounded-xl 
        ${variantClasses[variant]} 
        ${sizeClasses[size].padding}
        ${className}
      `}
    >
      {/* Icon */}
      {Icon && (
        <div className="mb-3 opacity-60">
          <Icon size={size === 'sm' ? 20 : size === 'lg' ? 28 : 24} />
        </div>
      )}
      
      {/* Value */}
      <div className={`${sizeClasses[size].value} mb-2 tracking-tight`}>
        {value}
      </div>
      
      {/* Label */}
      <div className={`${sizeClasses[size].label} text-white/60 mb-1`}>
        {label}
      </div>
      
      {/* Description */}
      {description && (
        <div className="text-xs text-white/40 mt-2">
          {description}
        </div>
      )}
    </div>
  );
}
