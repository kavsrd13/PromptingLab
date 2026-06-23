import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Brain, CheckSquare, Layers } from 'lucide-react';

export function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl space-y-6 flex flex-col items-center"
      >
        <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-indigo-500 blur-3xl rounded-full"
          />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-[1px] border-dashed border-indigo-300 rounded-full opacity-50"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 border-[1px] border-indigo-200 rounded-full opacity-50"
          />
          
          <div className="relative z-10 w-16 h-16 bg-white rounded-2xl shadow-xl border border-indigo-50 flex items-center justify-center overflow-hidden">
            <motion.div 
              animate={{
                background: [
                   'linear-gradient(45deg, #4f46e5, #e879f9)',
                   'linear-gradient(45deg, #06b6d4, #4f46e5)',
                   'linear-gradient(45deg, #4f46e5, #e879f9)',
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 opacity-20"
            />
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path 
                d="M12 2L2 7L12 12M12 2L22 7L12 12M12 2V12M2 7V17L12 22M12 22L22 17V7M12 22V12" 
                stroke="#312e81" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
              />
            </svg>
          </div>
        </div>
        <h1 className="text-[40px] md:text-[56px] font-bold text-slate-900 tracking-tight leading-[1.1]">
          Master the Art of <br />
          Talking to AI
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
          Learn how to turn AI into your ultimate workplace sidekick in 15 minutes. A highly practical framework for daily productivity.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="grid md:grid-cols-3 gap-6 max-w-4xl text-left w-full"
      >
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="bg-slate-100 w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 mb-4 content-start shrink-0">
            <Brain size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Think like an Intern</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Stop treating AI like a mind-reader. Learn the "Capable Intern" mindset to get precise results.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="bg-slate-100 w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 mb-4 content-start shrink-0">
            <Layers size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">The 4-Part Structure</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Master the anatomy of a perfect prompt: Persona, Context, Task, Constraints.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="bg-slate-100 w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 mb-4 content-start shrink-0">
            <CheckSquare size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Real-World Mastery</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Assemble and validate your prompts with interactive builders and real-world scenarios.</p>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="px-8 py-3.5 bg-slate-900 text-white font-bold rounded-lg text-base shadow-sm hover:bg-slate-800 transition"
      >
        Start the Course →
      </motion.button>
    </div>
  );
}
