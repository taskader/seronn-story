import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'default' | 'icon';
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
    ghost: 'bg-transparent text-white/80 hover:bg-white/5 hover:text-white',
    outline: 'bg-transparent border border-white/20 text-white hover:bg-white/5'
  };

  const sizeClasses = {
    sm: 'px-6 py-3 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-10 py-5 text-lg',
    default: 'px-8 py-4 text-base', // Alias for md
    icon: 'h-10 w-10 p-2 flex items-center justify-center' // Square button for icons
  };

  // If validation fails (e.g. invalid size passed), default to md
  const sizeClass = sizeClasses[size as keyof typeof sizeClasses] || sizeClasses.md;
  const variantClass = variantClasses[variant] || variantClasses.primary;

  const widthClass = fullWidth ? 'w-full' : '';

  const combinedClasses = `${baseClasses} ${variantClass} ${sizeClass} ${widthClass} ${className}`;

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
