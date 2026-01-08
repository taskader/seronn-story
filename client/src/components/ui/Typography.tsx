import React from 'react';

export interface FootnoteProps {
  children: React.ReactNode;
  variant?: 'default' | 'muted' | 'cyan';
  className?: string;
}

/**
 * Footnote Text Style
 * 
 * Used for: Legal disclaimers, small context, additional info
 * Pattern: text-xs, reduced opacity, subtle appearance
 * 
 * Examples:
 * - "Password access provided after meeting booking"
 * - "All costs are Year 1 estimates"
 * - "Market days: Monday-Friday 9:30 AM - 4:00 PM ET"
 */
export function Footnote({ 
  children, 
  variant = 'default',
  className = '' 
}: FootnoteProps) {
  const variantClasses = {
    default: 'text-white/40',
    muted: 'text-white/30',
    cyan: 'text-cyan-400/60'
  };
  
  return (
    <p className={`text-xs ${variantClasses[variant]} ${className}`}>
      {children}
    </p>
  );
}

/**
 * Additional typography utilities
 */

export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Eyebrow Text
 * 
 * Used for: Section labels, category markers, timestamps
 * Pattern: Uppercase, tracked spacing, cyan accent, small size
 */
export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <div className={`text-cyan-400 text-xs tracking-[0.2em] uppercase ${className}`}>
      {children}
    </div>
  );
}

export interface OutcomeStatementProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Outcome Statement
 * 
 * Used for: Short benefit statements, value propositions
 * Pattern: text-lg, white/60, concise single line
 * 
 * Examples:
 * - "Market day content factory plus live tournaments plus rewards loops"
 * - "16 FTEs → Zero staff"
 */
export function OutcomeStatement({ children, className = '' }: OutcomeStatementProps) {
  return (
    <p className={`text-lg text-white/60 ${className}`}>
      {children}
    </p>
  );
}

export interface LabelProps {
  children: React.ReactNode;
  variant?: 'default' | 'muted';
  className?: string;
}

/**
 * Label Text
 * 
 * Used for: Form labels, metric labels, data point descriptions
 */
export function Label({ children, variant = 'default', className = '' }: LabelProps) {
  const variantClasses = {
    default: 'text-white/60',
    muted: 'text-white/40'
  };
  
  return (
    <label className={`text-sm ${variantClasses[variant]} ${className}`}>
      {children}
    </label>
  );
}
