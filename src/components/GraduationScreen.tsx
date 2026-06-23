import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, Download, CheckSquare, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { quizQuestions } from '../data';

export function GraduationScreen({ score, onReset }: { score: number, onReset: () => void }) {
  const total = quizQuestions.length;
  const isPerfect = score === total;

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#34d399', '#fbbf24', '#818cf8', '#60a5fa']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#34d399', '#fbbf24', '#818cf8', '#60a5fa']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1 flex flex-col items-center justify-center space-y-12 py-10"
    >
      <div className="text-center space-y-4 relative">
        <motion.div 
           initial={{ scale: 0, rotate: -45 }}
           animate={{ scale: 1, rotate: 0 }}
           transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
           className="inline-flex items-center justify-center w-24 h-24 bg-yellow-100 border-4 border-yellow-200 rounded-full mb-2 text-yellow-600 shadow-xl relative z-10"
        >
           <Trophy size={48} strokeWidth={1.5} />
        </motion.div>
        
        {/* Decorative Stars */}
        <motion.div 
          initial={{ opacity: 0, x: -30, y: 10, rotate: -30 }}
          animate={{ opacity: 1, x: -50, y: -20, rotate: -15 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute top-0 left-0 text-yellow-400"
        >
          <Star fill="currentColor" size={24} />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30, y: 10, rotate: 30 }}
          animate={{ opacity: 1, x: 50, y: -10, rotate: 15 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="absolute top-0 right-0 text-yellow-300"
        >
          <Star fill="currentColor" size={20} />
        </motion.div>
        
        <div className="flex justify-center text-emerald-600 font-bold mb-2">
           <span className="text-lg bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Score: {score}/{total}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          {isPerfect ? "Prompt Master" : "Prompt Explorer"}
        </h1>
        <p className="text-lg font-medium text-slate-500">
          Course Complete. Here is your reference guide.
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="font-bold text-[15px] border-b border-slate-100 pb-4 flex justify-between items-center text-slate-800">
          Cheat Sheet: The Core Rules
          <button className="text-slate-400 hover:text-slate-900 transition flex items-center gap-2 text-[13px] font-semibold">
            <Download size={16} /> Save
          </button>
        </h3>
        
        <div className="space-y-6 text-[14px]">
          <div className="flex gap-4">
            <div className="mt-1 flex-shrink-0 text-slate-400"><CheckSquare size={18} /></div>
            <div>
              <p className="font-bold text-slate-800 mb-1">1. Treat AI like a Day-One Intern</p>
              <p className="text-slate-500 leading-relaxed">Provide the background context they lack. Never assume they know your goals.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-1 flex-shrink-0 text-slate-400"><CheckSquare size={18} /></div>
            <div>
              <p className="font-bold text-slate-800 mb-1">2. Use the 4-Part Structure</p>
              <p className="text-slate-500 font-mono text-[13px] tracking-tight bg-slate-50 p-2 rounded border border-slate-100 mt-2 inline-block">
                Persona + Context + Task + Constraints
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-1 flex-shrink-0 text-slate-400"><CheckSquare size={18} /></div>
            <div>
              <p className="font-bold text-slate-800 mb-1">3. Set Strict Constraints</p>
              <p className="text-slate-500 leading-relaxed">Always specify word limits, tone, and formatting (e.g., "bullet points only", "no jargon").</p>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={onReset}
        className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition shadow-sm"
      >
        <RefreshCcw size={16} /> Retake Course
      </button>
    </motion.div>
  );
}
