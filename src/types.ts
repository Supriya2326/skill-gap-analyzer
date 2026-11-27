import type { Recommendation } from '@/lib/analyzer';

export type AnalysisMethod = 'resume' | 'manual';

export type AppStep = 'landing' | 'method' | 'role' | 'resume-input' | 'skill-input' | 'analyzing' | 'results' | 'skill-test';

export interface ExtractedSkill {
  name: string;
  category: string;
}

export interface SavedAnalysis {
  id: string;
  method: AnalysisMethod;
  target_role: string;
  user_skills: string[];
  missing_skills: string[];
  matching_skills: string[];
  match_percentage: number;
  recommendations: Recommendation[];
  resume_text: string | null;
  created_at: string;
}
