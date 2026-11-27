import { useState, useCallback } from 'react';
import { Landing } from '@/components/Landing';
import { MethodSelect } from '@/components/MethodSelect';
import { RoleSelect } from '@/components/RoleSelect';
import { ResumeInput } from '@/components/ResumeInput';
import { SkillInput } from '@/components/SkillInput';
import { Analyzing } from '@/components/Analyzing';
import { Results } from '@/components/Results';
import { SkillTest } from '@/components/SkillTest';
import { extractSkillsFromText, analyzeGap, type GapAnalysisResult } from '@/lib/analyzer';
import { TARGET_ROLES, type TargetRole } from '@/data/roles';
import { supabase } from '@/lib/supabase';
import type { AnalysisMethod, AppStep, ExtractedSkill } from '@/types';

export default function App() {
  const [step, setStep] = useState<AppStep>('landing');
  const [method, setMethod] = useState<AnalysisMethod>('resume');
  const [targetRole, setTargetRole] = useState<TargetRole | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [userSkills, setUserSkills] = useState<ExtractedSkill[]>([]);
  const [result, setResult] = useState<GapAnalysisResult | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const handleStart = () => setStep('method');

  const handleMethodSelect = (m: AnalysisMethod) => {
    setMethod(m);
    setStep('role');
  };

  const handleRoleSelect = (role: TargetRole) => {
    setTargetRole(role);
    if (method === 'resume') {
      setStep('resume-input');
    } else {
      setStep('skill-input');
    }
  };

  const handleAnalyze = useCallback(
    async (skills: ExtractedSkill[], text?: string) => {
      if (!targetRole) return;
      setStep('analyzing');

      // Simulate processing time for UX
      await new Promise((r) => setTimeout(r, 1800));

      const analysisResult = analyzeGap(skills, targetRole);
      setResult(analysisResult);

      // Save to Supabase
      try {
        const { data, error } = await supabase
          .from('analyses')
          .insert({
            method,
            target_role: targetRole.title,
            user_skills: skills.map((s) => s.name),
            missing_skills: analysisResult.missingSkills.map((s) => s.name),
            matching_skills: analysisResult.matchingSkills.map((s) => s.name),
            match_percentage: analysisResult.matchPercentage,
            recommendations: analysisResult.recommendations,
            resume_text: text || null,
          })
          .select('id')
          .maybeSingle();

        if (data) setSavedId(data.id);
        if (error) console.log('Supabase save skipped:', error.message);
      } catch {
        // Non-blocking: results still show even if save fails
      }

      setStep('results');
    },
    [targetRole, method]
  );

  const handleResumeAnalyze = (text: string) => {
    setResumeText(text);
    const skills = extractSkillsFromText(text);
    setUserSkills(skills);
    handleAnalyze(skills, text);
  };

  const handleManualAnalyze = (skills: ExtractedSkill[]) => {
    setUserSkills(skills);
    handleAnalyze(skills);
  };

  const handleRestart = () => {
    setStep('landing');
    setMethod('resume');
    setTargetRole(null);
    setResumeText('');
    setUserSkills([]);
    setResult(null);
    setSavedId(null);
  };

  const handleBack = () => {
    if (step === 'skill-test') setStep('results');
    else if (step === 'results') setStep('role');
    else if (step === 'resume-input' || step === 'skill-input') setStep('role');
    else if (step === 'role') setStep('method');
    else if (step === 'method') setStep('landing');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {step === 'landing' && <Landing onStart={handleStart} />}
      {step === 'method' && <MethodSelect onSelect={handleMethodSelect} onBack={handleBack} />}
      {step === 'role' && (
        <RoleSelect
          roles={TARGET_ROLES}
          onSelect={handleRoleSelect}
          onBack={handleBack}
          method={method}
        />
      )}
      {step === 'resume-input' && targetRole && (
        <ResumeInput
          targetRole={targetRole}
          onAnalyze={handleResumeAnalyze}
          onBack={handleBack}
        />
      )}
      {step === 'skill-input' && targetRole && (
        <SkillInput
          targetRole={targetRole}
          onAnalyze={handleManualAnalyze}
          onBack={handleBack}
        />
      )}
      {step === 'analyzing' && targetRole && <Analyzing targetRole={targetRole} method={method} />}
      {step === 'results' && result && targetRole && (
        <Results result={result} targetRole={targetRole} method={method} onRestart={handleRestart} savedId={savedId} onStartTest={() => setStep('skill-test')} />
      )}
      {step === 'skill-test' && result && targetRole && (
        <SkillTest result={result} targetRoleTitle={targetRole.title} onRestart={handleRestart} />
      )}
    </div>
  );
}