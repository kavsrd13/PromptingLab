import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions } from '../data';
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react';

export function QuizScreen({ onFinish }: { onFinish: (score: number) => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const question = quizQuestions[currentIdx];

  const handleSelect = (id: string) => {
    if (hasAnswered) return;
    setSelectedOption(id);
    setHasAnswered(true);
    
    const option = question.options.find(o => o.id === id);
    if (option?.isCorrect) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      onFinish(score);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
      <div className="w-full mb-6 flex justify-between items-end">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-slate-200 text-slate-600 inline-block">
            Evaluation
          </div>
          <h2 className="text-[28px] font-bold text-slate-800 tracking-tight mt-2 mb-0">Knowledge Check</h2>
        </div>
        <span className="text-[13px] font-bold text-slate-400 bg-white border border-slate-200 px-3 py-1.5 rounded-md shadow-sm">
          {currentIdx + 1} / {quizQuestions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentIdx}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="w-full bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <h3 className="text-lg font-semibold text-slate-800 mb-8 leading-snug">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map(opt => {
              const isSelected = selectedOption === opt.id;
              let btnClass = "border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-slate-700";
              let icon = null;

              if (hasAnswered) {
                if (opt.isCorrect) {
                  btnClass = "bg-emerald-50 border-emerald-500 text-emerald-900";
                  icon = <CheckCircle2 className="text-emerald-500" size={20} />;
                } else if (isSelected) {
                  btnClass = "bg-slate-50 border-slate-300 text-slate-900";
                  icon = <XCircle className="text-slate-400" size={20} />;
                } else {
                  btnClass = "border-slate-100 text-slate-400 opacity-60";
                }
              } else if (isSelected) {
                btnClass = "border-slate-900 bg-slate-50 text-slate-900";
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.id)}
                  disabled={hasAnswered}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${btnClass}`}
                >
                  <span className="font-medium text-[14px] leading-relaxed">{opt.text}</span>
                  {icon}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {hasAnswered && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-slate-50 rounded-lg text-[14px] text-slate-600 leading-relaxed border border-slate-100">
                  <span className="font-bold text-slate-900 text-[12px] uppercase tracking-widest block mb-1">Explanation</span> 
                  {question.explanation}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {hasAnswered && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 flex justify-end"
            >
              <button 
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition shadow-sm"
              >
                {currentIdx < quizQuestions.length - 1 ? "Next Question" : "See Results"} <ChevronRight size={18} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
