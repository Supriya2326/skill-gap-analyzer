import { FileText, CheckSquare, ArrowLeft, ArrowRight } from 'lucide-react';
import type { AnalysisMethod } from '@/types';

interface MethodSelectProps {
  onSelect: (method: AnalysisMethod) => void;
  onBack: () => void;
}

export function MethodSelect({ onSelect, onBack }: MethodSelectProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-4xl">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <h2 className="text-3xl md:text-4xl font-bold mb-3">Choose Your Method</h2>
        <p className="text-slate-400 mb-10 text-lg">
          How would you like to identify your current skills?
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Resume Upload */}
          <button
            onClick={() => onSelect('resume')}
            className="group text-left p-8 rounded-2xl border border-slate-700 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
              <FileText className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-100 mb-3">Upload Resume</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Paste your resume text and our system will automatically scan it for known technical
              skills, tools, and technologies using keyword matching.
            </p>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium">
              Get started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Manual Selection */}
          <button
            onClick={() => onSelect('manual')}
            className="group text-left p-8 rounded-2xl border border-slate-700 hover:border-emerald-500/50 bg-slate-900/50 hover:bg-slate-900 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
              <CheckSquare className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-100 mb-3">Select Skills Manually</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Browse a curated list of skills across categories and check off the ones you already
              have. Great if you don't have a resume handy or want precise control.
            </p>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-medium">
              Get started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
