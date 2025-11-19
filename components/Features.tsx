import React from 'react';
import { Terminal, Zap, Users, Award } from 'lucide-react';

const FeatureCard = ({ title, desc, icon: Icon, color, borderColor }: any) => (
  <div className={`bg-white dark:bg-zinc-900 border-4 ${borderColor} p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:translate-y-[-4px] transition-transform`}>
    <div className={`w-16 h-16 ${color} border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-none`}>
      <Icon size={32} className="text-white" strokeWidth={2.5} />
    </div>
    <h3 className="text-2xl font-bold mb-4 uppercase">{title}</h3>
    <p className="font-mono text-sm md:text-base">{desc}</p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-googleBlue/10 dark:bg-gray-900 border-b-4 border-black dark:border-white">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
            <h2 className="text-5xl font-black uppercase mb-4">Why Choose Us?</h2>
            <div className="w-24 h-2 bg-black dark:bg-white mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            title="Hands-On Code" 
            desc="No theory without practice. Build real LLM applications from day one using Python & TypeScript."
            icon={Terminal}
            color="bg-googleBlue"
            borderColor="border-black dark:border-white"
          />
          <FeatureCard 
            title="Fast Track" 
            desc="Skip the math PhD. We focus on engineering and implementation of SOTA models."
            icon={Zap}
            color="bg-googleRed"
            borderColor="border-black dark:border-white"
          />
          <FeatureCard 
            title="Community" 
            desc="Join 10,000+ builders in our private Discord. Hackathons every weekend."
            icon={Users}
            color="bg-googleYellow"
            borderColor="border-black dark:border-white"
          />
          <FeatureCard 
            title="Certified" 
            desc="Earn certificates that actually mean something in the industry. Proof of work included."
            icon={Award}
            color="bg-googleGreen"
            borderColor="border-black dark:border-white"
          />
        </div>
      </div>
    </section>
  );
};