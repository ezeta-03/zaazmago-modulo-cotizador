import React from 'react';

const Input = ({ 
  label, 
  error, 
  helperText,
  icon: Icon,
  required = false,
  className = '',
  containerClassName = '',
  ...props 
}) => {
  return (
    <div className={containerClassName}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon size={18} className="text-gray-400" />
          </div>
        )}
        
        <input
          className={`
            w-full px-4 py-2 border rounded-lg outline-none transition-all
            ${Icon ? 'pl-10' : ''}
            ${error 
              ? 'border-red-300 focus:ring-2 focus:ring-red-200 focus:border-red-500' 
              : 'border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500'
            }
            ${className}
          `}
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default Input;