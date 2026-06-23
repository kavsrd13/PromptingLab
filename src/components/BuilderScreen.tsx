import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Copy } from 'lucide-react';
import { promptParts } from '../data';

export function BuilderScreen({ onNext }: { onNext: () => void }) {
  const [activeBuilderParts, setActiveBuilderParts] = useState<{ [key: string]: string }>({});

  const togglePart = (type: string, text: string) => {
    setActiveBuilderParts(prev => ({
      ...prev,
      [type]: text
    }));
  };

  const hasPersona = activeBuilderParts.persona;
  const hasContext = activeBuilderParts.context;
  const hasTask = activeBuilderParts.task;
  const hasConstraint = activeBuilderParts.constraint;
  const hasAdvanced = activeBuilderParts.advanced;

  const currentPrompt = `${hasPersona || ''}${hasContext || ''}${hasTask || ''}${hasConstraint || ''}${hasAdvanced || ''}`;
  const wordCount = currentPrompt.trim().split(/\s+/).filter(w => w.length > 0).length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col gap-6 h-[calc(100vh-140px)] min-h-0">
      <div className="flex justify-between items-end">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-slate-200 text-slate-600 inline-block mb-2">Practice</div>
          <h1 className="text-[28px] md:text-[32px] font-bold text-slate-800 tracking-tight leading-tight">Live Prompt Builder</h1>
        </div>
        <button onClick={onNext} className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-emerald-700 transition shadow-sm">
          Take the Quiz <ChevronRight size={18} />
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 flex-1 grid md:grid-cols-2 gap-10 md:gap-16 min-h-0 overflow-hidden">
        <div className="flex flex-col gap-6 overflow-y-auto pr-2 pb-8 h-full">
          {[
            { type: 'persona', label: '1. Define Persona', color: 'emerald' },
            { type: 'context', label: '2. Add Context', color: 'emerald' },
            { type: 'task', label: '3. Select Task', color: 'emerald' },
            { type: 'constraint', label: '4. Set Constraints', color: 'emerald' },
            { type: 'advanced', label: '5. Advanced (Optional)', color: 'indigo' }
          ].map(block => (
            <div key={block.type}>
              <h3 className="text-[13px] font-bold text-slate-400 uppercase tracking-widest mb-3">{block.label}</h3>
              <div className="flex flex-wrap gap-2">
                {promptParts.filter(p => p.type === block.type).map(p => {
                  const isSelected = activeBuilderParts[block.type] === p.text;
                  return (
                    <div 
                      key={p.id}
                      onClick={() => togglePart(block.type, p.text)}
                      className={`border border-slate-300 px-4 py-2 rounded-full text-[13px] cursor-pointer transition-colors ${isSelected ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-50'}`}
                    >
                      {p.label}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 rounded-xl border border-dashed border-slate-300 p-6 flex flex-col h-full min-h-[300px]">
          <h3 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-4 shrink-0">Generated Output</h3>
          
          <div className="flex-1 font-mono text-[14px] leading-relaxed text-slate-700 overflow-y-auto mb-4 whitespace-pre-wrap">
            {currentPrompt ? (
              <>
                {hasPersona && <span><span className="text-emerald-500 font-semibold">[Persona]</span> {hasPersona}<br/><br/></span>}
                {hasContext && <span><span className="text-emerald-500 font-semibold">[Context]</span> {hasContext}<br/><br/></span>}
                {hasTask && <span><span className="text-emerald-500 font-semibold">[Task]</span> {hasTask}<br/><br/></span>}
                {hasConstraint && <span><span className="text-emerald-500 font-semibold">[Constraints]</span> {hasConstraint}<br/><br/></span>}
                {hasAdvanced && <span><span className="text-indigo-500 font-semibold">[Advanced]</span> {hasAdvanced}</span>}
              </>
            ) : (
              <span className="text-slate-400 italic">Select chips to build your prompt...</span>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 mt-auto flex justify-between items-center shrink-0">
            <span className="text-[12px] text-slate-400 font-medium">
              This prompt is {wordCount} words. {wordCount > 15 && wordCount < 30 ? '(Ideal length)' : ''}
            </span>
            <button className="bg-white border border-slate-200 px-4 py-2 rounded-md text-[12px] font-semibold text-slate-700 shadow-sm flex items-center gap-2 hover:bg-slate-50 transition active:scale-95">
              <Copy size={14} /> Copy
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
