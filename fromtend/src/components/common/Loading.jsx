import React from 'react';

const Loading = ({ 
  size = 'md', 
  text = 'Cargando...', 
  fullScreen = false,
  overlay = false 
}) => {
  const sizes = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };
  
  const sizeClass = sizes[size] || sizes.md;
  
  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizeClass} relative`}>
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      {text && (
        <p className="text-gray-600 font-medium">{text}</p>
      )}
    </div>
  );
  
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        {spinner}
      </div>
    );
  }
  
  if (overlay) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 z-40">
        {spinner}
      </div>
    );
  }
  
  return (
    <div className="flex items-center justify-center py-8">
      {spinner}
    </div>
  );
};

export default Loading;