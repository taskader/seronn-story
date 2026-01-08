import React from 'react';

export interface PageLayoutProps {
  /**
   * Page content
   */
  children: React.ReactNode;
  
  /**
   * Layout variant
   */
  variant?: 'public' | 'vault';
  
  /**
   * Max width constraint
   */
  maxWidth?: 'default' | 'wide' | 'full';
  
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Page Layout
 * 
 * Provides consistent 12-column grid, margins, and vertical rhythm
 * Handles spacing for public pages (with top nav) vs vault pages (with sidebar)
 */
export function PageLayout({ 
  children, 
  variant = 'public',
  maxWidth = 'default',
  className = '' 
}: PageLayoutProps) {
  const maxWidthClasses = {
    default: 'max-w-[1440px]',
    wide: 'max-w-[1920px]',
    full: 'max-w-none'
  };

  if (variant === 'vault') {
    // Vault layout: sidebar navigation + content area
    return (
      <div className={`ml-64 min-h-screen bg-black ${className}`}>
        <div className={`${maxWidthClasses[maxWidth]} mx-auto px-8 lg:px-16 py-16`}>
          <div className="grid grid-cols-12 gap-8">
            {children}
          </div>
        </div>
      </div>
    );
  }

  // Public layout: top navigation + full-width content
  return (
    <div className={`min-h-screen bg-black pt-20 ${className}`}>
      <div className={`${maxWidthClasses[maxWidth]} mx-auto px-8 lg:px-16 py-16`}>
        <div className="grid grid-cols-12 gap-8">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Content Column
 * 
 * Wrapper for content within the 12-column grid
 * Handles column spanning and responsive behavior
 */
export interface ContentColumnProps {
  children: React.ReactNode;
  span?: 'full' | 'main' | 'sidebar' | number;
  start?: number;
  className?: string;
}

export function ContentColumn({ 
  children, 
  span = 'full',
  start,
  className = '' 
}: ContentColumnProps) {
  const spanClasses = {
    full: 'col-span-12',
    main: 'col-span-12 lg:col-span-8',
    sidebar: 'col-span-12 lg:col-span-4'
  };

  const spanClass = typeof span === 'number' 
    ? `col-span-12 lg:col-span-${span}` 
    : spanClasses[span];

  const startClass = start ? `lg:col-start-${start}` : '';

  return (
    <div className={`${spanClass} ${startClass} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Section Spacer
 * 
 * Provides consistent vertical rhythm between sections
 */
export interface SectionSpacerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function SectionSpacer({ size = 'md' }: SectionSpacerProps) {
  const sizeClasses = {
    sm: 'h-16',
    md: 'h-24',
    lg: 'h-32',
    xl: 'h-48'
  };

  return <div className={sizeClasses[size]} />;
}
