import { useState } from 'react';
import {
  Check,
  X,
  TrendingUp,
  RotateCcw,
  BookOpen,
  Clock,
  ArrowRight,
  Award,
  AlertTriangle,
  Target,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Brain,
} from 'lucide-react';
import type { TargetRole } from '@/data/roles';
import type { GapAnalysisResult, Recommendation } from '@/lib/analyzer';
import type { AnalysisMethod } from '@/types';

interface ResultsProps {
  result: GapAnalysisResult;
  targetRole: TargetRole;
  method: AnalysisMethod;
  onRestart: () => void;
  savedId: string | null;
  onStartTest: () => void;
}

export function Results({ result, targetRole, method, onRestart, savedId, onStartTest }: ResultsProps) {
  const { matchPercentage, matchingSkills, missingSkills, recommendations, userSkills } = result;
  const [expandedRecs, setExpandedRecs] = useState<Set<string>>(new Set());

  const toggleRec = (skill: string) => {
    const next = new Set(expandedRecs);
    if (next.has(skill)) next.delete(skill);
    else next.add(skill);
    setExpandedRecs(next);
  };

  const getMatchColor = (pct: number) => {
    if (pct >= 75) return { text: 'text-emerald-400', bg: 'from-emerald-500 to-teal-500', ring: 'stroke-emerald-500' };
    if (pct >= 50) return { text: 'text-cyan-400', bg: 'from-cyan-500 to-blue-500', ring: 'stroke-cyan-500' };
    if (pct >= 25) return { text: 'text-amber-400', bg: 'from-amber-500 to-orange-500', ring: 'stroke-amber-500' };
    return { text: 'text-red-400', bg: 'from-red-500 to-rose-500', ring: 'stroke-red-500' };
  };

  const colors = getMatchColor(matchPercentage);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (matchPercentage / 100) * circumference;

  const sortedRecs = [...recommendations].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-xs text-slate-400 mb-3">
              <Target className="w-3 h-3" />
              {targetRole.title}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Your Skill Gap Analysis</h2>
            <p className="text-slate-400 mt-2">
              {method === 'resume'
                ? 'Based on your resume text'
                : `Based on ${userSkills.length} selected skill${userSkills.length !== 1 ? 's' : ''}`}
              {savedId && <span className="text-slate-600"> - Analysis saved</span>}
            </p>
          </div>
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            New Analysis
          </button>
        </div>

        {/* Match Score Card */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="8" className="stroke-slate-800" />
                <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="8" strokeLinecap="round" className={colors.ring} strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1s ease-in-out' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-4xl font-bold ${colors.text}`}>{matchPercentage}%</span>
                <span className="text-xs text-slate-500 mt-1">Match Score</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 text-center">
              {matchPercentage >= 75
                ? 'Excellent match! You have most of the required skills.'
                : matchPercentage >= 50
                ? 'Good progress. Focus on the key missing skills below.'
                : matchPercentage >= 25
                ? 'Getting started. Several important skills to learn.'
                : 'Early stage. Focus on building foundational skills first.'}
            </p>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <StatCard icon={<Check className="w-5 h-5" />} label="Skills You Have" value={matchingSkills.length} color="emerald" />
            <StatCard icon={<X className="w-5 h-5" />} label="Skills to Learn" value={missingSkills.length} color="red" />
            <StatCard icon={<Award className="w-5 h-5" />} label="Critical Matched" value={matchingSkills.filter((s) => s.importance === 'critical').length} total={targetRole.skills.filter((s) => s.importance === 'critical').length} color="cyan" />
            <StatCard icon={<AlertTriangle className="w-5 h-5" />} label="Critical Missing" value={missingSkills.filter((s) => s.importance === 'critical').length} color="amber" />
          </div>
        </div>

        {/* Matching Skills */}
        {matchingSkills.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400" />
              Skills You Already Have ({matchingSkills.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {matchingSkills.map((skill) => (
                <div key={skill.name} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
                  <Check className="w-3.5 h-3.5" />
                  {skill.name}
                  <span className={`text-xs px-1.5 py-0.5 rounded ${skill.importance === 'critical' ? 'bg-emerald-500/20 text-emerald-400' : skill.importance === 'important' ? 'bg-slate-700 text-slate-400' : 'bg-slate-800 text-slate-500'}`}>
                    {skill.importance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {missingSkills.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <X className="w-5 h-5 text-red-400" />
              Skills You're Missing ({missingSkills.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((skill) => (
                <div key={skill.name} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
                  <X className="w-3.5 h-3.5" />
                  {skill.name}
                  <span className={`text-xs px-1.5 py-0.5 rounded ${skill.importance === 'critical' ? 'bg-red-500/20 text-red-400' : skill.importance === 'important' ? 'bg-slate-700 text-slate-400' : 'bg-slate-800 text-slate-500'}`}>
                    {skill.importance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {sortedRecs.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              Learning Recommendations
            </h3>
            <div className="space-y-3">
              {sortedRecs.map((rec) => (
                <RecommendationCard key={rec.skill} rec={rec} expanded={expandedRecs.has(rec.skill)} onToggle={() => toggleRec(rec.skill)} />
              ))}
            </div>
          </div>
        )}

        {/* CTA - FIXED: Test Button Added */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">
          <button
            onClick={onStartTest}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-semibold hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 hover:scale-105"
          >
            <Brain className="w-5 h-5" />
            Take Skill Test 🧠 - Pass / Fail Check
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onRestart}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
          >
            Run Another Analysis
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, total, color }: { icon: React.ReactNode; label: string; value: number; total?: number; color: string }) {
  const colorMap: Record<string, string> = {
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };
  return (
    <div className={`p-5 rounded-2xl border ${colorMap[color]}`}>
      <div className="flex items-center gap-2 mb-2">{icon}<span className="text-sm text-slate-400">{label}</span></div>
      <div className="text-2xl font-bold">{value}{total !== undefined && <span className="text-sm text-slate-500 font-normal"> / {total}</span>}</div>
    </div>
  );
}

function RecommendationCard({ rec, expanded, onToggle }: { rec: Recommendation; expanded: boolean; onToggle: () => void }) {
  const priorityConfig = {
    high: { label: 'High Priority', color: 'text-red-400 bg-red-500/10 border-red-500/20' },
    medium: { label: 'Medium Priority', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
    low: { label: 'Low Priority', color: 'text-slate-400 bg-slate-700/50 border-slate-600' },
  };
  const config = priorityConfig[rec.priority];
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden">
      <button onClick={onToggle} className="w-full flex items-center justify-between p-5 hover:bg-slate-900 transition-colors text-left">
        <div className="flex items-center gap-4">
          <div className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${config.color}`}>{config.label}</div>
          <div>
            <div className="font-semibold text-slate-200">{rec.skill}</div>
            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{rec.estimatedTime}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{rec.resources.length} resource{rec.resources.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>
        {expanded ? <ChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />}
      </button>
      {expanded && (
        <div className="px-5 pb-5 animate-in fade-in slide-in-from-top-2 duration-200">
          <p className="text-sm text-slate-400 mb-4">{rec.reason}</p>
          <div className="space-y-2">
            {rec.resources.map((resource, i) => (
              <a key={i} href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors group">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-slate-500" />
                  <div>
                    <div className="text-sm text-slate-200 group-hover:text-cyan-400 transition-colors">{resource.title}</div>
                    <div className="text-xs text-slate-500">{resource.type}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}