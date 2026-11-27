import { useState, useCallback } from 'react';
import { FileText, Upload, ArrowLeft, ArrowRight, AlertCircle, Sparkles, Loader2 } from 'lucide-react';
import type { TargetRole } from '@/data/roles';
import { extractSkillsFromText } from '@/lib/analyzer';
import type { ExtractedSkill } from '@/types';
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// PDF worker setup - IMPORTANT
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

interface ResumeInputProps {
  targetRole: TargetRole;
  onAnalyze: (text: string) => void;
  onBack: () => void;
}

export function ResumeInput({ targetRole, onAnalyze, onBack }: ResumeInputProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [detectedSkills, setDetectedSkills] = useState<ExtractedSkill[]>([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleTextChange = (value: string) => {
    setText(value);
    setError('');
    if (hasAnalyzed) setHasAnalyzed(false);
  };

  const handlePreview = useCallback(() => {
    if (text.trim().length < 50) {
      setError('Please paste at least a few sentences from your resume for accurate analysis.');
      return;
    }
    const skills = extractSkillsFromText(text);
    setDetectedSkills(skills);
    setHasAnalyzed(true);
  }, [text]);

  const handleSubmit = () => {
    if (text.trim().length < 50) {
      setError('Please paste at least a few sentences from your resume for accurate analysis.');
      return;
    }
    onAnalyze(text);
  };

  // --- NEW: PDF / DOC / DOCX / TXT Reader ---
  const extractTextFromFile = async (file: File): Promise<string> => {
    const lowerName = file.name.toLowerCase();

    // 1. PDF
    if (lowerName.endsWith('.pdf')) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map((item: any) => (item as any).str).join(' ');
        fullText += pageText + '\n';
      }
      return fullText;
    }

    // 2. DOCX / DOC
    if (lowerName.endsWith('.docx') || lowerName.endsWith('.doc')) {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    }

    // 3. TXT
    return await file.text();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['.pdf', '.doc', '.docx', '.txt'];
    const isAllowed = allowed.some(ext => file.name.toLowerCase().endsWith(ext));
    if (!isAllowed) {
      setError('Please upload PDF, DOC, DOCX or TXT file only.');
      return;
    }

    setIsLoading(true);
    setError('');
    setFileName(file.name);

    try {
      const content = await extractTextFromFile(file);
      if (!content || content.trim().length < 20) {
        setError('Could not read text from this file. It might be a scanned image PDF. Please paste text manually.');
      } else {
        setText(content);
        setHasAnalyzed(false);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to read file. Please try again or paste text manually.');
    } finally {
      setIsLoading(false);
      e.target.value = ''; // same file malli upload cheyadaniki
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-20">
      <div className="w-full max-w-3xl">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-xs text-cyan-300 mb-4">
            <FileText className="w-3 h-3" /> Resume Upload
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Paste Your Resume</h2>
          <p className="text-slate-400 text-lg">
            Target role: <span className="text-cyan-400 font-medium">{targetRole.title}</span>. Upload PDF / DOC / TXT or paste text.
          </p>
        </div>

        {/* Upload area - UPDATED */}
        <div className="mb-4">
          <label className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-slate-700 hover:border-cyan-500/40 cursor-pointer transition-colors group">
            {isLoading ? (
              <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
            ) : (
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            )}
            <span className="text-sm text-slate-400 group-hover:text-slate-300 text-center">
              {isLoading ? 'Reading your file...' : fileName ? `Uploaded: ${fileName} - Click to change` : 'Click to upload PDF, DOC, DOCX or TXT file'}
            </span>
            <span className="text-xs text-slate-500">PDF • DOC • DOCX • TXT supported</span>
            <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFileUpload} className="hidden" disabled={isLoading} />
          </label>
        </div>

        {/* Text area */}
        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Paste your resume text here... Include your experience, skills section, project descriptions, etc."
          className="w-full h-64 p-4 rounded-2xl bg-slate-900/80 border border-slate-700 text-slate-200 placeholder-slate-600 resize-y focus:outline-none focus:border-cyan-500/50 transition-colors text-sm leading-relaxed"
        />

        <div className="flex items-center justify-between mt-2 mb-6">
          <span className="text-xs text-slate-500">{text.length} characters</span>
          <button onClick={handlePreview} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors">
            <Sparkles className="w-4 h-4" /> Preview detected skills
          </button>
        </div>

        {hasAnalyzed && (
          <div className="mb-6 p-5 rounded-2xl bg-slate-900/80 border border-slate-700">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Detected Skills ({detectedSkills.length})</h3>
            {detectedSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {detectedSkills.map((skill) => (
                  <span key={skill.name} className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm">{skill.name}</span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No skills detected. Try adding more detail.</p>
            )}
          </div>
        )}

        {error && (
          <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
          </div>
        )}

        <div className="flex justify-end">
          <button onClick={handleSubmit} disabled={text.trim().length < 50 || isLoading} className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 disabled:hover:scale-100">
            Analyze My Skills <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}