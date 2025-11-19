import React, { useState } from 'react';
import { NeoButton } from './ui/NeoButton';
import { getCourseRecommendation } from '../services/geminiService';
import { Bot, Sparkles, Loader2 } from 'lucide-react';

export const AiAdvisor: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    try {
      const result = await getCourseRecommendation(input);
      setResponse(result);
    } catch (err) {
      setResponse("Oops! Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="advisor" className="py-20 bg-white dark:bg-neoBlack relative">
      {/* Decor elements */}
      <div className="absolute top-10 left-10 w-12 h-12 bg-googleYellow border-2 border-black rounded-full hidden md:block animate-bounce"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-googleBlue border-2 border-black rotate-12 hidden md:block"></div>

      <div className="container mx-auto px-6 max-w-3xl">
        <div className="bg-gray-100 dark:bg-zinc-800 border-4 border-black dark:border-white p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,1)] relative">
          
          <div className="absolute -top-6 -right-6 bg-googleRed text-white border-2 border-black px-4 py-2 font-bold transform rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            POWERED BY GEMINI 2.5
          </div>

          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-4 bg-white border-2 border-black rounded-full mb-4">
               <Bot size={40} className="text-black" />
            </div>
            <h2 className="text-4xl font-black uppercase mb-2">AI Course Advisor</h2>
            <p className="font-mono text-gray-600 dark:text-gray-300">
              Not sure where to start? Tell us what you like!
            </p>
          </div>

          <form onSubmit={handleAsk} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., I want to build a talking robot..."
                className="w-full p-4 text-lg font-mono bg-white dark:bg-black border-4 border-black dark:border-white focus:outline-none focus:ring-0 placeholder-gray-400 dark:text-white"
              />
            </div>
            <NeoButton 
                type="submit" 
                isFullWidth 
                color="yellow" 
                disabled={loading}
                className="flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {loading ? "Thinking..." : "Generate Path"}
            </NeoButton>
          </form>

          {response && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-black dark:bg-white text-green-400 dark:text-black p-6 font-mono text-sm md:text-base border-2 border-gray-500 overflow-hidden relative">
                    {/* Terminal header */}
                    <div className="absolute top-0 left-0 w-full h-6 bg-gray-800 dark:bg-gray-200 flex items-center px-2 gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="mt-4 whitespace-pre-wrap leading-relaxed">
                        {response}
                    </div>
                </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};