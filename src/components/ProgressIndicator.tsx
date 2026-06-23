import React from 'react';
import { motion } from 'motion/react';

export function ProgressIndicator({ progress }: { progress: number }) {
  return (
    <div className="flex-1 max-w-sm">
      <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
        <span>Course Progress</span>
        <span>{progress}%</span>
      </div>
      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-indigo-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
