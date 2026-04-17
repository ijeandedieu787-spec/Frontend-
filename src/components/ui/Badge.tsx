import { HTMLAttributes, forwardRef } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';
    
    const variants = {
      primary: 'bg-primary-100 text-primary-700 hover:bg-primary-200 hover:scale-105',
      secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105',
      success: 'bg-green-100 text-green-700 hover:bg-green-200 hover:scale-105',
      warning: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 hover:scale-105',
      danger: 'bg-red-100 text-red-700 hover:bg-red-200 hover:scale-105'
    };

    const sizes = {
      sm: 'text-xs px-2 py-0.5',
      md: 'text-sm px-2.5 py-0.5'
    };

    return (
      <span
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
