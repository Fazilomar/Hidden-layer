import React from 'react';
import { Sun, Moon, Cpu } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-neoBlack border-b-4 border-black dark:border-white px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="bg-googleYellow p-1 border-2 border-black dark:border-white">
            <Cpu size={32} className="text-black" />
        </div>
        <span className="text-2xl font-bold tracking-tighter uppercase hidden sm:block">
          The Hidden Layer
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex gap-6 font-bold text-lg">
          <a href="#courses" className="hover:underline decoration-4 decoration-googleBlue underline-offset-4">Courses</a>
          <a href="#advisor" className="hover:underline decoration-4 decoration-googleRed underline-offset-4">AI Advisor</a>
          <a href="#about" className="hover:underline decoration-4 decoration-googleGreen underline-offset-4">About</a>
        </div>

        <button 
            onClick={toggleTheme} 
            className="p-2 border-2 border-black dark:border-white bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 transition-colors"
            aria-label="Toggle Theme"
        >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </button>

        <div className="hidden sm:block">
            <NeoButton variant="primary" color="blue" className="py-2 px-4 text-sm">
                Join Now
            </NeoButton>
        </div>
      </div>
    </nav>
  );
};