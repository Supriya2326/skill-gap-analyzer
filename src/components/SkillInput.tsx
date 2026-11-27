import { useState, useMemo } from 'react';
import { CheckSquare, ArrowLeft, ArrowRight, Search, Check } from 'lucide-react';
import type { TargetRole } from '@/data/roles';
import { SKILL_KEYWORDS } from '@/data/skillDatabase';
import type { ExtractedSkill } from '@/types';

interface SkillInputProps {
  targetRole: TargetRole;
  onAnalyze: (skills: ExtractedSkill[]) => void;
  onBack: () => void;
}

export function SkillInput({ targetRole, onAnalyze, onBack }: SkillInputProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');

  const allSkills = useMemo(() => {
    const seen = new Set<string>();
    const result: { name: string; category: string }[] = [];
    for (const skill of SKILL_KEYWORDS) {
      if (!seen.has(skill.canonical)) {
        seen.add(skill.canonical);
        result.push({ name: skill.canonical, category: skill.category });
      }
    }
    return result.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  }, []);

  const filteredSkills = useMemo(() => {
    if (!search.trim()) return allSkills;
    const q = search.toLowerCase();
    return allSkills.filter(
      (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );
  }, [allSkills, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof allSkills>();
    for (const skill of filteredSkills) {
      if (!map.has(skill.category)) map.set(skill.category, []);
      map.get(skill.category)!.push(skill);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredSkills]);

  const toggleSkill = (name: string) => {
    const next = new Set(selected);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    setSelected(next);
  };

  const handleSubmit = () => {
    const skills: ExtractedSkill[] = Array.from(selected).map((name) => {
      const skill = allSkills.find((s) => s.name === name);
      return { name, category: skill?.category || 'Other' };
    });
    onAnalyze(skills);
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-20">
      <div className="w-full max-w-4xl">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-xs text-emerald-300 mb-4">
            <CheckSquare className="w-3 h-3" />
            Manual Skill Selection
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Select Your Skills</h2>
          <p className="text-slate-400 text-lg">
            Target role: <span className="text-emerald-400 font-medium">{targetRole.title}</span>.
            Check off all the skills you currently have.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>

        {/* Selected count */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-slate-400">
            <span className="text-emerald-400 font-semibold">{selected.size}</span> skill
            {selected.size !== 1 ? 's' : ''} selected
          </span>
          {selected.size > 0 && (
            <button
              onClick={() => setSelected(new Set())}
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Skill groups */}
        <div className="space-y-6 mb-8 max-h-[50vh] overflow-y-auto pr-2">
          {grouped.map(([category, skills]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const isSelected = selected.has(skill.name);
                  return (
                    <button
                      key={skill.name}
                      onClick={() => toggleSkill(skill.name)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isSelected
                          ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-800/50 border border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={selected.size === 0}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
          >
            Analyze My Skills
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
