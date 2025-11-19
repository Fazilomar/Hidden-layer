import React from 'react';

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  color?: 'blue' | 'red' | 'yellow' | 'green';
  isFullWidth?: boolean;
}

export const NeoButton: React.FC<NeoButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  color = 'blue',
  isFullWidth = false,
  ...props 
}) => {
  
  const getColorClasses = () => {
    if (variant === 'outline') return 'bg-transparent dark:text-white';
    
    switch (color) {
      case 'red': return 'bg-googleRed text-white';
      case 'yellow': return 'bg-googleYellow text-black';
      case 'green': return 'bg-googleGreen text-white';
      case 'blue': 
      default: return 'bg-googleBlue text-white';
    }
  };

  const baseClasses = `
    font-bold py-3 px-6 border-4 border-black dark:border-white 
    shadow-neo dark:shadow-neoDark
    active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
    transition-all duration-200 ease-in-out
    text-lg uppercase tracking-wide
  `;

  const widthClass = isFullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${baseClasses} ${getColorClasses()} ${widthClass} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};