import { useState, useEffect } from 'react';
import { BookOpen, Trophy, ArrowRight, ExternalLink, Clock, CheckCircle2, XCircle, Brain, RotateCcw } from 'lucide-react';
import { getQuestionsForRole } from '@/data/quiz';
import type { GapAnalysisResult } from '@/lib/analyzer';

interface Props {
  result: GapAnalysisResult;
  targetRoleTitle: string;
  onRestart: () => void;
}

export function SkillTest({ result, targetRoleTitle, onRestart }: Props) {
  const questions = getQuestionsForRole(targetRoleTitle);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showExplain, setShowExplain] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes for 20 questions

  const q = questions[idx];
  const percentage = Math.round((score / questions.length) * 100);
  const isPass = percentage >= 60;

  // Timer
  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finished]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleSelect = (i: number) => {
    setSelected(i);
    setShowExplain(true);
  };

  const handleNext = () => {
    const isCorrect = selected === q.answer;
    if (isCorrect) setScore(score + 1);
    if (idx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
      setShowExplain(false);
    }
  };

  const handlePrev = () => {
    if (idx > 0) {
      setIdx(idx - 1);
      setSelected(null);
      setShowExplain(false);
    }
  };

  // ---------- RESULT SCREEN ----------
  if (finished) {
    return (
      <div className="min-h-screen px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <div className={`p-8 rounded-2xl border text-center ${isPass ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-amber-500/10 border-amber-500/30'}`}>
            {isPass ? <Trophy className="w-14 h-14 text-emerald-400 mx-auto mb-3" /> : <BookOpen className="w-14 h-14 text-amber-400 mx-auto mb-3" />}
            <h2 className="text-3xl font-bold">
              {isPass ? 'Congratulations! You Passed!' : 'Keep Learning - Almost There!'}
            </h2>
            <p className="text-slate-400 mt-2">Test for: <b className="text-cyan-400">{targetRoleTitle}</b> • 20 Questions</p>
            <p className="text-6xl font-bold my-5">{percentage}% <span className="text-lg text-slate-400">({score}/{questions.length} Correct)</span></p>

            <div className="flex justify-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm">✓ Correct: {score}</span>
              <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-sm">✗ Wrong: {questions.length - score}</span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm">Pass Mark: 60%</span>
            </div>

            <div className="text-left p-5 rounded-xl bg-slate-900/80 border border-slate-800 mt-4">
              <h3 className="font-semibold text-cyan-400 mb-2">AI Suggestion For You:</h3>
              {isPass ? (
                <div className="text-sm text-slate-300 space-y-2">
                  <p>✅ You are <b>READY</b> for <b>{targetRoleTitle}</b> role!</p>
                  <p>• Your resume skills and test score both match.</p>
                  <p>• Next Step: Apply for Internships / Jobs in {targetRoleTitle}.</p>
                  <p>• Add this to your resume: <b>"Skill Test: {percentage}% in {targetRoleTitle}"</b></p>
                  <p>• Build 1 Real-time Project and add it to GitHub to stand out.</p>
                </div>
              ) : (
                <div className="text-sm text-slate-300 space-y-2">
                  <p>⚠️ You are not fully ready for <b>{targetRoleTitle}</b> yet.</p>
                  <p>• Your weak areas: {result.missingSkills.map(s => s.name).join(', ') || 'Fundamentals'}</p>
                  <p>• Practice with the resources below for 2 weeks and retake the test.</p>
                  <p>• Focus on Basic to Intermediate topics first, then Advanced.</p>
                </div>
              )}
            </div>
          </div>

          {!isPass && result.recommendations.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Learning Resources For You</h3>
              <div className="space-y-3">
                {result.recommendations.map((rec) => (
                  <div key={rec.skill} className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="font-semibold">{rec.skill} - <span className="text-xs text-slate-400">{rec.estimatedTime}</span></div>
                    <p className="text-sm text-slate-400 mt-1">{rec.reason}</p>
                    <div className="mt-3 space-y-2">
                      {rec.resources.map((r, i) => (
                        <a key={i} href={r.url} target="_blank" rel="noreferrer" className="flex justify-between p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm">
                          {r.title} <ExternalLink className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isPass && (
            <div className="mt-6 p-5 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="font-semibold mb-2">Next Steps After Passing:</h3>
              <ul className="text-sm text-slate-400 space-y-1 list-disc ml-5">
                <li>Apply for {targetRoleTitle} jobs on LinkedIn / Internshala</li>
                <li>Add test score to your resume: "Skill Test: {percentage}% in {targetRoleTitle}"</li>
                <li>Maintain 2 projects on GitHub</li>
                <li>Prepare for HR + Technical Interview questions</li>
              </ul>
            </div>
          )}

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={onRestart} className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700">New Analysis</button>
            <button onClick={() => window.location.reload()} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold inline-flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Retake Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- QUIZ SCREEN ----------
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-xs text-slate-400">
            <Brain className="w-3 h-3 text-amber-400" />
            {targetRoleTitle} • Skill Test
          </div>
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${timeLeft < 120 ? 'bg-red-500/20 text-red-300' : 'bg-slate-800 text-slate-300'}`}>
            <Clock className="w-3 h-3" /> {formatTime(timeLeft)} Left
          </div>
        </div>

        <div className="flex justify-between text-sm text-slate-400 mb-2 mt-4">
          <span>Question <b className="text-white">{idx + 1} / {questions.length}</b></span>
          <span>Score: <b className="text-emerald-400">{score}</b></span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-slate-800 rounded-full mb-2">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Level: {idx < 7 ? 'Basic' : idx < 14 ? 'Intermediate' : 'Advanced'} • {idx < 7 ? 'Basics - Easy' : idx < 14 ? 'Core Concepts' : 'Advanced / Interview Level'}
        </p>

        {/* Question */}
        <h2 className="text-2xl font-bold mb-6 leading-snug">{q.q}</h2>

        {/* Options */}
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = showExplain && i === q.answer;
            const isWrong = showExplain && isSelected && i !== q.answer;
            return (
              <button
                key={i}
                onClick={() => !showExplain && handleSelect(i)}
                className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all ${
                  isCorrect ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                  : isWrong ? 'border-red-500 bg-red-500/15 text-red-200'
                  : isSelected ? 'border-cyan-500 bg-cyan-500/10'
                  : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                }`}
              >
                <span><span className="font-bold mr-2 text-slate-400">{String.fromCharCode(65 + i)}.</span> {opt}</span>
                {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                {isWrong && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplain && (
          <div className={`mt-4 text-sm p-4 rounded-xl border ${selected === q.answer ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-amber-500/10 border-amber-500/30 text-amber-200'}`}>
            <b>{selected === q.answer ? '✓ Correct! ' : '✗ Wrong! '}</b> {q.explain}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button onClick={handlePrev} disabled={idx === 0} className="px-5 py-3 rounded-xl bg-slate-800 disabled:opacity-40">← Prev</button>
          <button onClick={handleNext} disabled={selected === null} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-2">
            {idx + 1 === questions.length ? 'Finish Test' : 'Next'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 mt-4">Select an answer to see explanation • Pass mark is 60%</p>
      </div>
    </div>
  );
}