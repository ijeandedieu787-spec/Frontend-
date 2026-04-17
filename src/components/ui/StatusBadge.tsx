import { HTMLAttributes, forwardRef } from 'react';

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status: 'registered' | 'pending' | 'completed' | 'active' | 'requested' | 'approved' | 'rejected';
  size?: 'sm' | 'md';
}

const StatusBadge = forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ className = '', status, size = 'md', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';
    
    const variants = {
      registered: 'bg-blue-100 text-blue-700 hover:bg-blue-200 hover:scale-105',
      pending: 'bg-amber-100 text-amber-700 hover:bg-amber-200 hover:scale-105',
      completed: 'bg-green-100 text-green-700 hover:bg-green-200 hover:scale-105',
      active: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 hover:scale-105',
      requested: 'bg-purple-100 text-purple-700 hover:bg-purple-200 hover:scale-105',
      approved: 'bg-green-100 text-green-700 hover:bg-green-200 hover:scale-105',
      rejected: 'bg-red-100 text-red-700 hover:bg-red-200 hover:scale-105'
    };

    const sizes = {
      sm: 'text-xs px-2 py-0.5',
      md: 'text-sm px-2.5 py-0.5'
    };

    return (
      <span
        ref={ref}
        className={`${baseStyles} ${variants[status]} ${sizes[size]} ${className}`}
        {...props}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  }
);

StatusBadge.displayName = 'StatusBadge';

export { StatusBadge };
