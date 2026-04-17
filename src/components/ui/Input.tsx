import { InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-sm font-medium text-gray-700 transition-colors duration-200 group-hover:text-gray-800">
            {label}
          </label>
        )}
        <div className="relative group">
          <input
            ref={ref}
            className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 focus:shadow-sm hover:shadow-sm group-hover:border-gray-400 ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
            {...props}
          />
          {/* Subtle focus indicator */}
          <div className="absolute inset-0 rounded-lg bg-primary-500 opacity-0 group-focus-within:opacity-10 transition-opacity duration-200 pointer-events-none" />
        </div>
        {error && (
          <p className="text-sm text-red-600 animate-fade-in">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
