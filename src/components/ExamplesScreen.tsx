import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, XCircle, CheckCircle2 } from 'lucide-react';

export function ExamplesScreen({ onNext }: { onNext: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-slate-200 text-slate-600 inline-block mb-2">
            Practice
          </div>
          <h1 className="text-[28px] md:text-[32px] font-bold text-slate-800 tracking-tight leading-tight">
            Before & After Examples
          </h1>
          <p className="text-slate-500 mt-2 text-[15px] max-w-2xl">
            See how small changes in wording lead to significantly better results for common business tasks.
          </p>
        </div>
        <button onClick={onNext} className="bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-slate-800 transition shadow-sm shrink-0">
          Try Live Builder <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        <ExampleCard 
          title="Document Summarization"
          bad="Summarize this PDF for me."
          badDesc="The AI doesn't know the audience, what details to focus on, or how long the summary should be."
          good="Act as an executive assistant. Summarize the attached Q2 Sales Report PDF. Provide a 3-bullet summary of the most important revenue figures. List the top 2 challenges. Keep the total under 150 words."
          goodDesc="Extracts only key business metrics in a clean, readable format without unnecessary filler."
        />
        <ExampleCard 
          title="Client Email Drafting"
          bad="Write an email to a client who is upset about a delivery delay."
          badDesc="The tone might be overly formal, and the AI will invent fake solutions or details."
          good="Act as a customer relationship specialist. Draft a polite email to a client whose delivery is delayed by 3 days due to bad weather. Acknowledge frustration, offer 15% discount. Keep under 5 sentences, warm tone."
          goodDesc="Personalized, professional, and offers a specific solution without guessing."
        />
        <ExampleCard 
          title="Brainstorming & Scheduling"
          bad="Plan a team-building afternoon."
          badDesc="The AI will suggest a generic list of activities that might not fit your team's size or budget."
          good="Act as an office coordinator. Help plan a 3-hour team-building event for 15 remote employees visiting our physical office. Budget is $500. Focus on collaboration. Output as a 3-hour timeline breakdown."
          goodDesc="Realistic, budget-friendly schedule that fits the exact parameters and can be directly shared."
        />
      </div>
    </motion.div>
  );
}

function ExampleCard({ title, bad, badDesc, good, goodDesc }: any) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-6 shadow-sm">
      <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-3">{title}</h3>
      
      <div className="bg-rose-50/50 rounded-lg p-5 border border-rose-100 group">
        <div className="flex items-center gap-2 text-rose-600 font-bold text-[13px] uppercase tracking-wide mb-3">
          <XCircle size={16} /> Unstructured (Low Performance)
        </div>
        <div className="bg-white border border-rose-100 p-3 rounded text-[14px] font-mono text-slate-700 mb-3 group-hover:border-rose-300 transition-colors">
          "{bad}"
        </div>
        <p className="text-[13px] text-rose-700/80 leading-relaxed"><span className="font-semibold text-rose-800">What's Wrong:</span> {badDesc}</p>
      </div>

      <div className="bg-emerald-50/50 rounded-lg p-5 border border-emerald-100 group flex-1">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-[13px] uppercase tracking-wide mb-3">
          <CheckCircle2 size={16} /> Optimized (Structured)
        </div>
        <div className="bg-white border border-emerald-100 p-3 rounded text-[14px] font-mono text-slate-700 mb-3 group-hover:border-emerald-300 transition-colors leading-relaxed">
          "{good}"
        </div>
        <p className="text-[13px] text-emerald-700/80 leading-relaxed"><span className="font-semibold text-emerald-800">The Improvement:</span> {goodDesc}</p>
      </div>
    </div>
  );
}
