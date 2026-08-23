import React from 'react';
import { Play, Sparkles, CheckCircle2, ArrowRight, X } from 'lucide-react';

interface DemoScenarioBannerProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  onDismiss?: () => void;
}

export const DemoScenarioBanner: React.FC<DemoScenarioBannerProps> = ({
  currentStep,
  onSelectStep,
  onDismiss,
}) => {
  const steps = [
    { num: 1, label: '1. Citizen Voice (Telugu/Hindi)', tab: 'citizen-report' },
    { num: 2, label: '2. Gemini Multilingual AI', tab: 'ai-analysis' },
    { num: 3, label: '3. Gov Dashboard & Hotspots', tab: 'dashboard' },
    { num: 4, label: '4. AI Policy Recommendation', tab: 'recommendations' },
  ];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-indigo-800/60 text-white px-4 py-2.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-amber-500 text-slate-950 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="font-bold text-amber-300 font-['Outfit',sans-serif] mr-1.5">
              Competition Walkthrough Mode:
            </span>
            <span className="text-slate-300 hidden sm:inline">
              Follow the end-to-end 4-step pipeline from citizen voice to policy action.
            </span>
          </div>
        </div>

        {/* Pipeline Step Badges */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <button
                onClick={() => onSelectStep(s.num)}
                id={`demo-step-btn-${s.num}`}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                  currentStep === s.num
                    ? 'bg-amber-400 text-slate-950 font-bold shadow ring-1 ring-amber-300'
                    : currentStep > s.num
                    ? 'bg-indigo-900/80 text-emerald-300 border border-emerald-700/60'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
                }`}
              >
                {currentStep > s.num ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-700 text-[10px] flex items-center justify-center font-bold">
                    {s.num}
                  </span>
                )}
                <span>{s.label}</span>
              </button>
              {idx < steps.length - 1 && (
                <ArrowRight className="w-3 h-3 text-slate-600 hidden md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
