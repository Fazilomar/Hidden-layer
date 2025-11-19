import React from 'react';
import { NeoButton } from './ui/NeoButton';
import { BookOpen, Video, Code } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: "Generative AI Masterclass",
    level: "Intermediate",
    hours: 12,
    color: "blue",
    price: "$99",
    tags: ["LLMs", "RAG", "LangChain"]
  },
  {
    id: 2,
    title: "Computer Vision Zero to Hero",
    level: "Beginner",
    hours: 24,
    color: "green",
    price: "$120",
    tags: ["PyTorch", "YOLO", "OpenCV"]
  },
  {
    id: 3,
    title: "Reinforcement Learning",
    level: "Advanced",
    hours: 30,
    color: "red",
    price: "$150",
    tags: ["Agents", "Gym", "Math"]
  }
];

export const CourseList: React.FC = () => {
  const getBorderColor = (color: string) => {
    if (color === 'blue') return 'border-googleBlue';
    if (color === 'green') return 'border-googleGreen';
    if (color === 'red') return 'border-googleRed';
    return 'border-black';
  }

  const getBgColor = (color: string) => {
    if (color === 'blue') return 'bg-googleBlue';
    if (color === 'green') return 'bg-googleGreen';
    if (color === 'red') return 'bg-googleRed';
    return 'bg-black';
  }

  return (
    <section id="courses" className="py-20 bg-googleYellow/20 dark:bg-black border-b-4 border-black dark:border-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
           <div>
                <h2 className="text-5xl font-black uppercase">Curriculum</h2>
                <p className="text-xl font-mono mt-2">Latest drops from the lab.</p>
           </div>
           <NeoButton variant="secondary" className="bg-white text-black">View All Courses</NeoButton>
        </div>

        <div className="grid gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group bg-white dark:bg-zinc-900 border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col md:flex-row overflow-hidden hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                {/* Color Bar */}
                <div className={`h-4 md:h-auto md:w-6 ${getBgColor(course.color)} border-b-4 md:border-b-0 md:border-r-4 border-black dark:border-white`}></div>
                
                <div className="p-8 flex-grow">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`text-xs font-bold uppercase py-1 px-2 border-2 border-black dark:border-white bg-white dark:bg-black dark:text-white`}>
                            {course.level}
                        </span>
                        <span className="text-xs font-bold uppercase py-1 px-2 border-2 border-black dark:border-white bg-white dark:bg-black dark:text-white flex items-center gap-1">
                            <Video size={12} /> {course.hours} Hours
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">{course.title}</h3>
                    <div className="flex gap-2 mb-6">
                        {course.tags.map(tag => (
                            <span key={tag} className="font-mono text-sm text-gray-600 dark:text-gray-400">#{tag}</span>
                        ))}
                    </div>
                </div>

                <div className="p-8 bg-gray-50 dark:bg-zinc-800 border-t-4 md:border-t-0 md:border-l-4 border-black dark:border-white flex flex-col justify-center items-center min-w-[200px] gap-4">
                    <span className="text-4xl font-black">{course.price}</span>
                    <NeoButton 
                        className="w-full text-sm" 
                        color={course.color as any}
                    >
                        Enroll Now
                    </NeoButton>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};