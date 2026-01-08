import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface SectionTitleProps {
  /**
   * Main heading text
   */
  title: string;
  
  /**
   * Optional eyebrow text above title (small, cyan accent)
   */
  eyebrow?: string;
  
  /**
   * Optional subtitle/description below title
   */
  subtitle?: string;
  
  /**
   * Optional icon to display before eyebrow
   */
  icon?: LucideIcon;
  
  /**
   * Alignment
   */
  align?: 'left' | 'center';
  
  /**
   * Additional className for container
   */
  className?: string;
}

/**
 * Section Title Block
 * 
 * Used for: Major section headings across all pages
 * Pattern: [Icon] Eyebrow (cyan) → Title (h2) → Subtitle (muted)
 * 
 * Examples:
 * - "THE PROBLEM" → "Traditional teams cost $4.6M and miss the moment"
 * - "VAULT ACCESS" → "13 detailed breakdowns of the entire system"
 */
export function SectionTitle({
  title,
  eyebrow,
  subtitle,
  icon: Icon,
  align = 'center',
  className = ''
}: SectionTitleProps) {
  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  
  return (
    <div className={`flex flex-col gap-3 ${alignClasses} ${className}`}>
      {/* Eyebrow */}
      {(eyebrow || Icon) && (
        <div className="flex items-center gap-2 text-cyan-400 text-xs tracking-[0.2em] uppercase">
          {Icon && <Icon size={14} />}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      
      {/* Title */}
      <h2 className="text-white max-w-4xl">
        {title}
      </h2>
      
      {/* Subtitle */}
      {subtitle && (
        <p className="text-white/60 text-lg max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
