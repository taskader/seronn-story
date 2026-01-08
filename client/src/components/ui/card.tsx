import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface CardProps {
  /**
   * Card title
   */
  title?: string;

  /**
   * Card description/subtitle
   */
  description?: string;

  /**
   * Optional icon
   */
  icon?: LucideIcon;

  /**
   * Card content
   */
  children?: React.ReactNode;

  /**
   * Visual variant
   */
  variant?: 'default' | 'highlighted' | 'danger' | 'success';

  /**
   * Hover effect
   */
  hoverable?: boolean;

  /**
   * Click handler
   */
  onClick?: () => void;

  /**
   * Additional className
   */
  className?: string;
}

/**
 * Card - Default
 * 
 * Used for: Content containers, feature blocks, info panels
 * Pattern: Subtle border, dark background, minimal elevation
 */
export function Card({
  title,
  description,
  icon: Icon,
  children,
  variant = 'default',
  hoverable = false,
  onClick,
  className = ''
}: CardProps) {
  const variantClasses = {
    default: 'bg-white/5 border-white/20',
    highlighted: 'bg-cyan-400/5 border-cyan-400/30 shadow-lg shadow-cyan-400/10',
    danger: 'bg-red-500/5 border-red-500/30',
    success: 'bg-green-500/5 border-green-500/30'
  };

  const hoverClasses = hoverable
    ? 'hover:bg-white/10 hover:border-white/30 hover:-translate-y-1 cursor-pointer'
    : '';

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={`
        border rounded-xl p-6 transition-all duration-200
        ${variantClasses[variant]}
        ${hoverClasses}
        ${onClick ? 'text-left w-full' : ''}
        ${className}
      `}
    >
      {/* Header */}
      {(Icon || title) && (
        <div className="flex items-start gap-3 mb-4">
          {Icon && (
            <div className={`
              p-2 rounded-lg
              ${variant === 'highlighted' ? 'bg-cyan-400/10 text-cyan-400' : 'bg-white/5 text-white/60'}
            `}>
              <Icon size={20} />
            </div>
          )}

          {title && (
            <div className="flex-1">
              <h3 className="text-white mb-1">{title}</h3>
              {description && (
                <p className="text-white/60 text-sm">{description}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      {children && (
        <div className="text-white/80">
          {children}
        </div>
      )}
    </Component>
  );
}

/**
 * Highlighted Card
 * 
 * Used for: Featured content, primary CTAs, important information
 * Pattern: Cyan accent, subtle glow, elevated appearance
 */
export function HighlightedCard(props: CardProps) {
  return <Card {...props} variant="highlighted" />;
}

/**
 * Danger Card
 * 
 * Used for: Warnings, errors, cost comparisons (traditional approach)
 */
export function DangerCard(props: CardProps) {
  return <Card {...props} variant="danger" />;
}

/**
 * Success Card
 * 
 * Used for: Positive metrics, achievements, confirmations
 */
export function SuccessCard(props: CardProps) {
  return <Card {...props} variant="success" />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={className} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={className} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}
