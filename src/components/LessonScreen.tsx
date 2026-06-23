import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Bot, Code2, Link, Sparkles } from 'lucide-react';

export function LessonScreen({ step, onNext }: { step: 'module1' | 'module2' | 'module3' | 'module4'; onNext: () => void }) {
  
  const content = {
    module1: {
      tag: 'Module 1',
      title: 'Communicating with Clarity',
      desc: 'Transition from search-engine keywords to clear, conversational instruction.',
      body: (
        <div className="flex flex-col gap-8">
          <div className="h-40 md:h-48 rounded-2xl bg-slate-900 relative overflow-hidden flex items-center justify-center shadow-inner">
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
              className="absolute bg-indigo-500 w-48 h-48 rounded-full blur-[60px]" 
            />
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }} 
              className="absolute border border-indigo-400/20 w-64 h-64 rounded-full border-dashed" 
            />
            <div className="relative z-10 bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/10">
              <Bot className="text-indigo-300 w-10 h-10" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">The "Capable Intern" Analogy</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">
                An AI model is not a Google search engine that looks for exact keywords. It is also not a human colleague who understands unspoken rules, office politics, or implicit context. The best way to think of it is as a brand-new office intern on their first day: eager and fast, knows general facts, but has <strong>no office context</strong>.
              </p>
              <div className="bg-slate-50 border border-slate-200 p-5 text-[14px] font-medium text-slate-700 rounded-xl space-y-2">
                <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Gives clear goals</p>
                <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Supplies resources</p>
                <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Defines rules</p>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">The 4-Part Framework</h3>
              <ul className="space-y-4">
                <motion.li whileHover={{ x: 5 }} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-[14px] transition-colors hover:border-indigo-200">
                  <strong className="text-slate-800 block mb-1">1. Persona</strong> <span className="font-mono text-[13px] bg-slate-50 p-1 px-2 rounded border border-slate-100">"Act as an experienced support manager..."</span>
                </motion.li>
                <motion.li whileHover={{ x: 5 }} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-[14px] transition-colors hover:border-indigo-200">
                  <strong className="text-slate-800 block mb-1">2. Context & Files</strong> <span className="font-mono text-[13px] bg-slate-50 p-1 px-2 rounded border border-slate-100">"Here is the complaint email..."</span>
                </motion.li>
                <motion.li whileHover={{ x: 5 }} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-[14px] transition-colors hover:border-indigo-200">
                  <strong className="text-slate-800 block mb-1">3. Task</strong> <span className="font-mono text-[13px] bg-slate-50 p-1 px-2 rounded border border-slate-100">"Draft a polite response..."</span>
                </motion.li>
                <motion.li whileHover={{ x: 5 }} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-[14px] transition-colors hover:border-indigo-200">
                  <strong className="text-slate-800 block mb-1">4. Constraints</strong> <span className="font-mono text-[13px] bg-slate-50 p-1 px-2 rounded border border-slate-100">"Keep it under 150 words."</span>
                </motion.li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    module2: {
      tag: 'Module 2',
      title: 'Structuring with "Boxes"',
      desc: 'Learn how to organize prompts so the AI never gets confused.',
      body: (
        <div className="space-y-8 flex-1">
          <div className="h-40 md:h-48 rounded-2xl bg-slate-900 relative overflow-hidden flex flex-row items-center justify-center shadow-inner gap-4">
            <motion.div 
              animate={{ opacity: [0.1, 0.4, 0.1] }} 
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} 
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900" 
            />
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="z-10 bg-slate-800/80 px-4 py-2 font-mono text-blue-400 rounded-lg text-sm border border-blue-500/30">
              &lt;context&gt;
            </motion.div>
            <Code2 className="text-slate-500 w-6 h-6 z-10" />
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="z-10 bg-slate-800/80 px-4 py-2 font-mono text-orange-400 rounded-lg text-sm border border-orange-500/30">
              &lt;task&gt;
            </motion.div>
          </div>
          <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-lg">Using XML-Style Tags</h3>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              You can separate different parts of your prompt using clear labels enclosed in brackets, like <code>&lt;context&gt;</code> or <code>&lt;examples&gt;</code>. This helps models like Claude understand exactly where instructions end and reference files begin.
            </p>
            <div className="bg-slate-50 p-5 rounded-xl font-mono text-[14px] border border-slate-200 text-slate-700 whitespace-pre-wrap leading-relaxed shadow-sm">
              <span className="text-indigo-600 font-bold">&lt;context&gt;</span>{'\n'}We are launching a new app feature tomorrow.{'\n'}<span className="text-indigo-600 font-bold">&lt;/context&gt;</span>{'\n\n'}<span className="text-orange-600 font-bold">&lt;task&gt;</span>{'\n'}Draft a 3-bullet announcement.{'\n'}<span className="text-orange-600 font-bold">&lt;/task&gt;</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-emerald-50 border border-emerald-100 p-6 md:p-8 rounded-xl">
              <h3 className="font-bold text-emerald-800 mb-2">Focus on the Positive</h3>
              <p className="text-[14px] text-emerald-700 leading-relaxed">
                Tell the AI exactly what to do instead of what not to do.
                <br/><br/>
                <strong>Instead of:</strong> "Do not make it sound salesy."<br/>
                <strong>Try:</strong> "Write in a professional, objective, and consultative tone."
              </p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-indigo-50 border border-indigo-100 p-6 md:p-8 rounded-xl">
              <h3 className="font-bold text-indigo-800 mb-2">Few-Shot Prompting</h3>
              <p className="text-[14px] text-indigo-700 leading-relaxed">
                If you want your output to look a certain way, paste a perfect example draft in <code>&lt;example&gt;</code> tags. Just one perfect example drastically improves output quality and ensures the correct layout.
              </p>
            </motion.div>
          </div>
        </div>
      )
    },
    module3: {
      tag: 'Module 3',
      title: 'Chaining Tasks & Files',
      desc: 'Handle complex, multi-step tasks by breaking them down into smaller prompts.',
      body: (
        <div className="space-y-8 flex-1">
          <div className="h-40 md:h-48 rounded-2xl bg-slate-900 relative overflow-hidden flex flex-row items-center justify-center shadow-inner gap-8">
            {[1, 2, 3].map((step, i) => (
              <React.Fragment key={step}>
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.3, type: "spring" }}
                  className="w-12 h-12 rounded-full bg-slate-800 border-2 border-indigo-500/50 flex items-center justify-center text-indigo-300 font-bold relative z-10"
                >
                  {step}
                </motion.div>
                {i < 2 && (
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: i * 0.3 + 0.2, duration: 0.4 }}
                    className="h-0.5 w-16 bg-gradient-to-r from-indigo-500/50 to-emerald-500/50 origin-left"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8 h-full">
            <div className="bg-white shadow-sm border border-slate-200 p-6 md:p-8 rounded-xl space-y-4">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2"><Link size={18} className="text-indigo-500"/> Prompt Chaining</h3>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Using the output of one prompt as the input for the next. This allows you to tackle large, complex tasks without overwhelming the model or causing it to hallucinate.
              </p>
              <div className="space-y-3 mt-6 text-[14px]">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm"><strong className="text-slate-800">Step 1:</strong> Extract key goals from transcript.</div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm"><strong className="text-slate-800">Step 2:</strong> Generate budget draft based on those goals.</div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm"><strong className="text-slate-800">Step 3:</strong> Draft an executive summary of the final plan.</div>
              </div>
            </div>
            <div className="bg-white shadow-sm border border-slate-200 p-6 md:p-8 rounded-xl space-y-4">
              <h3 className="font-bold text-slate-800 text-lg">Split-Step Fact Checking</h3>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                If researching obscure topics or internal company files, split your prompt to prevent guessing.
              </p>
              <div className="mt-4 p-5 bg-orange-50 border border-orange-100 rounded-xl space-y-4">
                 <div>
                    <strong className="text-orange-900 block mb-1">First Ask:</strong>
                    <div className="bg-white p-3 rounded font-mono text-[13px] text-slate-700 shadow-sm border border-orange-100">"Verify if we have information on [Topic] in our attached files."</div>
                 </div>
                 <div>
                    <strong className="text-orange-900 block mb-1">Then Ask:</strong>
                    <div className="bg-white p-3 rounded font-mono text-[13px] text-slate-700 shadow-sm border border-orange-100">"Now write a summary based ONLY on those verified facts."</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    module4: {
      tag: 'Module 4',
      title: 'Maximizing Your AI Tools',
      desc: 'Different AI platforms have unique strengths. Know how to use them effectively.',
      body: (
        <div className="space-y-8 flex-1">
          <div className="h-40 md:h-48 rounded-2xl bg-slate-900 relative overflow-hidden flex items-center justify-center shadow-inner">
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute blur-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 w-64 h-64 rounded-full opacity-30"
            />
            <Sparkles className="text-white w-12 h-12 relative z-10 drop-shadow-xl" strokeWidth={1} />
          </div>
          <div className="grid md:grid-cols-3 gap-6 h-full">
            <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-3 transition-transform">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg mb-2">1</div>
              <h3 className="font-bold text-slate-800 text-lg">ChatGPT & Copilot</h3>
              <p className="text-[12px] font-bold uppercase tracking-widest text-slate-400">Conversational Partners</p>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                <strong className="text-slate-800">The Power Prompt Secret:</strong> Start your prompt with "Make this a power prompt: [Your basic idea]". The AI will rewrite and structure your prompt beautifully before answering. Also, always actively ask for alternatives when brainstorming.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-3 transition-transform">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg mb-2">2</div>
              <h3 className="font-bold text-slate-800 text-lg">Google Gemini</h3>
              <p className="text-[12px] font-bold uppercase tracking-widest text-slate-400">Workspace Integrations</p>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                Built directly into your daily workspace. Embrace the <strong className="text-slate-800">21-Word Rule</strong>: Google's data shows the most successful prompts average around exactly 21 words. Keep simple, direct workflows without over-engineering your inputs.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-3 transition-transform">
              <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center font-bold text-lg mb-2">3</div>
              <h3 className="font-bold text-slate-800 text-lg">Anthropic Claude</h3>
              <p className="text-[12px] font-bold uppercase tracking-widest text-slate-400">Format strictly</p>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                Highly organized and excels at processing massive documents. Claude thrives on explicit <strong className="text-slate-800">XML tags</strong> (e.g., <code>&lt;context&gt;</code>) and performs exceptionally well when given "Few-Shot" positive formatting constraints.
              </p>
            </motion.div>
          </div>
        </div>
      )
    }
  };

  const curr = content[step];

  return (
    <motion.div 
      key={step}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-slate-200 text-slate-600 inline-block mb-2">
            {curr.tag}
          </div>
          <h1 className="text-[28px] md:text-[32px] font-bold text-slate-800 tracking-tight leading-tight">
            {curr.title}
          </h1>
          <p className="text-slate-500 mt-2 text-[15px] max-w-2xl">
            {curr.desc}
          </p>
        </div>
        <button 
          onClick={onNext}
          className="bg-slate-900 text-white border-0 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-slate-800 transition shadow-sm w-fit shrink-0"
        >
          {step === 'module4' ? 'See Examples' : 'Next Module'} <ChevronRight size={18} />
        </button>
      </div>

      <div className="flex-1 min-h-0 bg-transparent flex flex-col mt-4">
        {curr.body}
      </div>
    </motion.div>
  );
}
