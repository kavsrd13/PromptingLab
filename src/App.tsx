import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Step } from './types';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LessonScreen } from './components/LessonScreen';
import { ExamplesScreen } from './components/ExamplesScreen';
import { BuilderScreen } from './components/BuilderScreen';
import { QuizScreen } from './components/QuizScreen';
import { GraduationScreen } from './components/GraduationScreen';

const sections = [
  {
    title: "Curriculum",
    items: [
      { id: 'module1' as Step, label: '1. Clarity & Basics' },
      { id: 'module2' as Step, label: '2. Using "Boxes"' },
      { id: 'module3' as Step, label: '3. Chaining & Files' },
      { id: 'module4' as Step, label: '4. Maximizing Tools' },
    ]
  },
  {
    title: "Practice",
    items: [
      { id: 'examples' as Step, label: 'Before & After' },
      { id: 'builder' as Step, label: 'Live Builder' },
    ]
  },
  {
    title: "Evaluation",
    items: [
      { id: 'quiz' as Step, label: 'Knowledge Check' },
    ]
  }
];

const stepsToProgress: Record<Step, number> = {
  welcome: 0,
  module1: 15,
  module2: 30,
  module3: 45,
  module4: 60,
  examples: 75,
  builder: 85,
  quiz: 95,
  graduation: 100,
};

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('welcome');
  const [quizScore, setQuizScore] = useState(0);

  const currentProgress = stepsToProgress[currentStep];

  return (
    <div className="h-screen bg-slate-50 text-slate-800 font-sans flex flex-col overflow-hidden relative">
      {/* Subtle Ambient Background Animation */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-300 blur-[120px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-emerald-200 blur-[120px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Header */}
      {currentStep !== 'welcome' && currentStep !== 'graduation' && (
        <nav className="relative z-10 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-900 rounded-md flex items-center justify-center text-white font-black">P</div>
            <span className="font-bold text-lg tracking-tight">PromptAcademy</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="text-[11px] text-slate-500 uppercase font-semibold mb-1 tracking-wider">Course Progress</div>
              <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${currentProgress}%` }} />
              </div>
            </div>
            <div className="text-sm font-semibold text-emerald-500">{currentProgress}%</div>
          </div>
        </nav>
      )}

      {/* Main Content Area */}
      {currentStep === 'welcome' || currentStep === 'graduation' ? (
        <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto p-6 md:p-8 flex flex-col overflow-y-auto w-full max-w-none">
          {currentStep === 'welcome' && <WelcomeScreen onNext={() => setCurrentStep('module1')} />}
          {currentStep === 'graduation' && <GraduationScreen score={quizScore} onReset={() => setCurrentStep('welcome')} />}
        </main>
      ) : (
        <div className="relative z-10 flex flex-1 overflow-hidden">
          <aside className="w-[260px] bg-white/80 backdrop-blur-md border-r border-slate-200 p-6 flex flex-col gap-6 shrink-0 hidden md:flex">
             {sections.map(section => (
               <div key={section.title} className="space-y-1">
                 <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-4 mb-2">{section.title}</div>
                 {section.items.map(s => {
                    const isActive = s.id === currentStep;
                    return (
                       <div key={s.id} onClick={() => setCurrentStep(s.id)} className={`px-4 py-2.5 rounded-lg text-[14px] font-medium cursor-pointer flex items-center transition-colors ${isActive ? 'bg-slate-100 text-slate-900 border border-slate-200/50 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border border-transparent'}`}>
                          {s.label}
                       </div>
                    );
                 })}
               </div>
             ))}
             <div className="mt-auto">
                 <div className="bg-slate-100 text-slate-700 p-4 rounded-xl text-[13px] border border-slate-200 leading-relaxed shadow-sm">
                    <strong>The Intern Rule:</strong><br/>Treat AI as a Day-One intern. High capability, zero context. Give clear instructions.
                 </div>
             </div>
          </aside>
          <main className="flex-1 p-6 md:px-10 md:py-10 flex flex-col gap-6 overflow-y-auto bg-slate-50/50 backdrop-blur-[2px]">
             {currentStep === 'module1' && <LessonScreen step="module1" onNext={() => setCurrentStep('module2')} />}
             {currentStep === 'module2' && <LessonScreen step="module2" onNext={() => setCurrentStep('module3')} />}
             {currentStep === 'module3' && <LessonScreen step="module3" onNext={() => setCurrentStep('module4')} />}
             {currentStep === 'module4' && <LessonScreen step="module4" onNext={() => setCurrentStep('examples')} />}
             {currentStep === 'examples' && <ExamplesScreen onNext={() => setCurrentStep('builder')} />}
             {currentStep === 'builder' && <BuilderScreen onNext={() => setCurrentStep('quiz')} />}
             {currentStep === 'quiz' && (
               <QuizScreen 
                 onFinish={(score) => {
                   setQuizScore(score);
                   setCurrentStep('graduation');
                 }} 
               />
             )}
          </main>
        </div>
      )}
    </div>
  );
}
