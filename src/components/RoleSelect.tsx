import {
  Layout,
  Server,
  Layers,
  Brain,
  GitBranch,
  Smartphone,
  Target,
  PenTool,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import type { TargetRole } from '@/data/roles';
import type { AnalysisMethod } from '@/types';

interface RoleSelectProps {
  roles: TargetRole[];
  onSelect: (role: TargetRole) => void;
  onBack: () => void;
  method: AnalysisMethod;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layout,
  Server,
  Layers,
  Brain,
  GitBranch,
  Smartphone,
  Target,
  PenTool,
};

export function RoleSelect({ roles, onSelect, onBack, method }: RoleSelectProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-5xl">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-xs text-slate-400 mb-4">
            <span
              className={`w-2 h-2 rounded-full ${method === 'resume' ? 'bg-cyan-400' : 'bg-emerald-400'}`}
            />
            {method === 'resume' ? 'Resume Upload' : 'Manual Skill Selection'}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Select Your Target Role</h2>
          <p className="text-slate-400 text-lg">
            Which role are you targeting? We'll compare your skills against its requirements.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {roles.map((role) => {
            const Icon = iconMap[role.icon] || Target;
            return (
              <button
                key={role.id}
                onClick={() => onSelect(role)}
                className="group text-left p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/40 bg-slate-900/50 hover:bg-slate-900 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-colors">
                    <Icon className="w-6 h-6 text-slate-300 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">{role.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{role.description}</p>
                <div className="text-xs text-slate-500">
                  {role.skills.length} skills tracked
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
