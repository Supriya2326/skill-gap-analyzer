import { Loader2 } from 'lucide-react';
import type { TargetRole } from '@/data/roles';
import type { AnalysisMethod } from '@/types';

interface AnalyzingProps {
  targetRole: TargetRole;
  method: AnalysisMethod;
}

export function Analyzing({ targetRole, method }: AnalyzingProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-100 mb-3">Analyzing Your Skills</h2>
        <p className="text-slate-400 max-w-md mx-auto">
          {method === 'resume'
            ? `Scanning your resume for skills and comparing against ${targetRole.title} requirements...`
            : `Comparing your selected skills against ${targetRole.title} requirements...`}
        </p>

        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
