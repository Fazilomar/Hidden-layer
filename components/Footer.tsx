import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t-4 border-black">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
            <h4 className="text-2xl font-black uppercase mb-2">The Hidden Layer</h4>
            <p className="font-mono text-gray-400">© 2024. Built with raw tensors.</p>
        </div>
        
        <div className="flex gap-6">
            <a href="#" className="hover:text-googleBlue transition-colors transform hover:scale-110"><Github size={32} /></a>
            <a href="#" className="hover:text-googleBlue transition-colors transform hover:scale-110"><Twitter size={32} /></a>
            <a href="#" className="hover:text-googleBlue transition-colors transform hover:scale-110"><Linkedin size={32} /></a>
        </div>
      </div>
    </footer>
  );
};