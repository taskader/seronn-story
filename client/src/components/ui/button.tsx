import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

/**
 * Primary Button - White background, high contrast, main CTAs
 * Used for: Request Access, Schedule Meeting, primary actions
 */
export function PrimaryButton({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-lg transition-all font-medium';

  const variantClasses = {
    primary: 'bg-white text-black hover:bg-white/90 shadow-xl shadow-white/40',
    secondary: 'bg-white/5 border border-white/20 text-white hover:bg-white/10',
    ghost: 'bg-transparent text-white/80 hover:bg-white/5 hover:text-white'
  };

  const sizeClasses = {
    sm: 'px-6 py-3 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-10 py-5 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;

  return (
    <button className={combinedClasses} {...props}>
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18} />}
    </button>
  );
}

/**
 * Secondary Button - Outlined, lower emphasis actions
 * Used for: Secondary navigation, alternative options
 */
export function SecondaryButton(props: ButtonProps) {
  return <PrimaryButton {...props} variant="secondary" />;
}

/**
 * Ghost Button - Minimal, lowest emphasis
 * Used for: Tertiary actions, inline links, dismissals
 */
export function GhostButton(props: ButtonProps) {
  return <PrimaryButton {...props} variant="ghost" />;
}

export const Button = PrimaryButton;
