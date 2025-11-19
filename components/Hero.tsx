import React from 'react';
import { NeoButton } from './ui/NeoButton';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <header className="relative overflow-hidden border-b-4 border-black dark:border-white">
      {/* Marquee Background Effect */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 dark:opacity-5 pointer-events-none flex flex-col justify-between py-10 select-none overflow-hidden">
        <div className="whitespace-nowrap text-9xl font-black text-black dark:text-white animate-marquee">
          NEURAL NETWORKS • DEEP LEARNING • GENERATIVE AI • LLMS • 
        </div>
        <div className="whitespace-nowrap text-9xl font-black text-black dark:text-white animate-marquee2">
           TRANSFORMERS • COMPUTER VISION • NLP • DATA SCIENCE •
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block bg-googleGreen border-2 border-black text-white font-bold px-4 py-1 transform -rotate-2 mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            v2.0 Now Live 🚀
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
            UNLOCK THE <br />
            <span className="bg-googleYellow text-black px-2 inline-block transform rotate-1 border-4 border-black dark:border-white">HIDDEN</span> <span className="text-outline-black dark:text-outline-white text-transparent bg-clip-text bg-gradient-to-r from-googleBlue to-googleRed">LAYER</span>
          </h1>

          <p className="text-xl md:text-2xl font-bold font-mono max-w-2xl mx-auto bg-white dark:bg-neoBlack border-2 border-black dark:border-white p-4 shadow-neo dark:shadow-neoDark">
            Master Artificial Intelligence without the boring academic fluff. 
            Raw, practical, and ready for deployment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
            <NeoButton color="red" className="text-xl flex items-center justify-center gap-2">
              Start Learning <ArrowRight strokeWidth={3} />
            </NeoButton>
            <NeoButton variant="outline" className="text-xl bg-white dark:bg-transparent dark:text-white">
              View Syllabus
            </NeoButton>
          </div>
        </div>
      </div>
      
      <style>{`
        .text-outline-black {
            -webkit-text-stroke: 2px black;
        }
        .dark .text-outline-white {
            -webkit-text-stroke: 2px white;
        }
        @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
        }
        @keyframes marquee2 {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
        }
        .animate-marquee { animation: marquee 20s linear infinite; }
        .animate-marquee2 { animation: marquee2 25s linear infinite; }
      `}</style>
    </header>
  );
};