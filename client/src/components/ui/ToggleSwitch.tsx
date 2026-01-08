import React from 'react';

export interface ToggleSwitchOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

export interface ToggleSwitchProps<T extends string = string> {
  /**
   * Array of options (2 or 3 states supported)
   */
  options: ToggleSwitchOption<T>[];
  
  /**
   * Currently selected value
   */
  value: T;
  
  /**
   * Change handler
   */
  onChange: (value: T) => void;
  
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
 * Toggle Switch (2 or 3 state)
 * 
 * Used for: Mode switching, view toggles, coverage options
 * 
 * Examples:
 * - Coverage: "Market Days Only" | "Expanded Coverage"
 * - View: "Timeline" | "Table" | "Chart"
 * - Mode: "Annual" | "Monthly"
 */
export function ToggleSwitch<T extends string = string>({
  options,
  value,
  onChange,
  size = 'md',
  className = ''
}: ToggleSwitchProps<T>) {
  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3'
  };
  
  const gridCols = options.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
  
  return (
    <div className={`inline-flex ${className}`}>
      <div className={`bg-white/5 border border-white/20 rounded-lg p-1 grid ${gridCols} gap-1`}>
        {options.map((option) => {
          const isActive = value === option.value;
          
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={`
                ${sizeClasses[size]}
                rounded-md transition-all duration-200
                ${isActive 
                  ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30' 
                  : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                }
              `}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="whitespace-nowrap">{option.label}</span>
                {option.description && (
                  <span className={`text-xs opacity-70 ${isActive ? 'text-black/70' : 'text-white/40'}`}>
                    {option.description}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
