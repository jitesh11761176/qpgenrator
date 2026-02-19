import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  fullScreen?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  label = 'Loading...', 
  fullScreen = false 
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4'
  };

  const containerClasses = fullScreen 
    ? "flex flex-col items-center justify-center min-h-screen bg-white/50 backdrop-blur-sm fixed inset-0 z-50"
    : "flex flex-col items-center justify-center p-4";

  return (
    <div className={containerClasses}>
      <div className={`${sizeClasses[size]} border-primary-500 border-t-transparent rounded-full animate-spin`}></div>
      {label && <p className={`mt-4 font-semibold text-slate-700 ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>{label}</p>}
    </div>
  );
};

export default LoadingSpinner;
