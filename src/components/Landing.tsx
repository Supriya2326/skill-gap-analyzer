import { Brain, FileText, CheckSquare, ArrowRight, Sparkles, TrendingUp, Target } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

export function Landing({ onStart }: LandingProps) {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8 animate-pulse">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-cyan-300 font-medium">AI-Powered Skill Analysis</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Skill Gap
          </span>
          <br />
          <span className="text-slate-100">Analyzer</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 text-center max-w-2xl mb-12 leading-relaxed">
          Discover the skills you have and the skills you need. Upload your resume or pick your
          skills manually, choose a target role, and get a personalized gap analysis with learning
          recommendations.
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
        >
          Start Analysis
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl w-full">
          <FeatureCard
            icon={<FileText className="w-7 h-7" />}
            title="Resume Upload"
            description="Paste your resume text and we'll automatically extract your skills using keyword matching."
            color="cyan"
          />
          <FeatureCard
            icon={<CheckSquare className="w-7 h-7" />}
            title="Manual Selection"
            description="Pick your current skills from a curated list and compare them against your target role."
            color="emerald"
          />
          <FeatureCard
            icon={<TrendingUp className="w-7 h-7" />}
            title="Gap Analysis"
            description="See your match percentage, missing skills, and get curated learning resources."
            color="teal"
          />
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-12 mt-16 text-center">
          <Stat number="8" label="Target Roles" />
          <Stat number="100+" label="Skills Tracked" />
          <Stat number="2" label="Analysis Methods" />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    cyan: 'border-cyan-500/20 hover:border-cyan-500/40 text-cyan-400 bg-cyan-500/5',
    emerald: 'border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 bg-emerald-500/5',
    teal: 'border-teal-500/20 hover:border-teal-500/40 text-teal-400 bg-teal-500/5',
  };

  return (
    <div
      className={`p-6 rounded-2xl border ${colorMap[color]} transition-all duration-300 hover:scale-[1.02]`}
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-100 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
        {number}
      </div>
      <div className="text-sm text-slate-500 mt-1">{label}</div>
    </div>
  );
}
