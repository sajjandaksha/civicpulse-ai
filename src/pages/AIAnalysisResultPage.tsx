import React from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  MapPin, 
  Globe2, 
  Activity, 
  ShieldCheck, 
  Flame, 
  Building2, 
  Layers,
  ArrowUpRight,
  Info
} from 'lucide-react';
import { AIAnalysisResponse } from '../types';
import { PriorityScoreGauge } from '../components/PriorityScoreGauge';

interface AIAnalysisResultPageProps {
  analysis: AIAnalysisResponse;
  onNavigateToDashboard: () => void;
  onSubmitAnother: () => void;
  onNavigateToHotspots: () => void;
}

export const AIAnalysisResultPage: React.FC<AIAnalysisResultPageProps> = ({
  analysis,
  onNavigateToDashboard,
  onSubmitAnother,
  onNavigateToHotspots,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-emerald-950 font-['Outfit',sans-serif]">
              AI Infrastructure Analysis Complete
            </h2>
            <p className="text-xs text-emerald-800">
              Request classified, translated, urgency-scored, and integrated into national demand index.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-block px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-lg border border-emerald-300">
          Gemini 3.7 Intelligence
        </span>
      </div>

      {/* Main Results Dashboard Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Card Header */}
        <div className="p-6 sm:p-8 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-950 text-sky-300 border border-sky-800">
                {analysis.category} Infrastructure
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{analysis.location}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-['Outfit',sans-serif] text-white">
              {analysis.subcategory}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Affected Public Domain: <span className="text-slate-200 font-semibold">{analysis.affectedService}</span>
            </p>
          </div>

          {/* Priority Score Meter */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shrink-0">
            <PriorityScoreGauge
              score={analysis.priorityScore}
              breakdown={analysis.scoreBreakdown}
              size="lg"
            />
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Multilingual Translation Comparison Box */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                <Globe2 className="w-4 h-4 text-sky-600" />
                <span>Multilingual Understanding Pipeline</span>
              </span>
              <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full border border-sky-200">
                Detected: {analysis.language} ({analysis.languageCode.toUpperCase()})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Original Language Input */}
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
                <span className="text-[11px] font-bold text-slate-500 block uppercase">
                  Original Citizen Voice ({analysis.language})
                </span>
                <p className="text-slate-800 text-sm leading-relaxed italic">
                  "{analysis.originalText}"
                </p>
              </div>

              {/* Translated English Output */}
              <div className="p-3.5 bg-sky-50/50 rounded-xl border border-sky-200 space-y-1">
                <span className="text-[11px] font-bold text-sky-800 block uppercase">
                  English Standardized Synthesis
                </span>
                <p className="text-slate-900 text-sm leading-relaxed font-medium">
                  "{analysis.translatedText}"
                </p>
              </div>
            </div>
          </div>

          {/* AI Summary & Reasoning Factors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI Summary */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 font-['Outfit',sans-serif]">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span>AI Engineering Summary</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {analysis.summary}
              </p>
            </div>

            {/* Why This Matters / Reasoning Factors */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 font-['Outfit',sans-serif]">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Why This Matters (AI Evidence Factors)</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
                {analysis.reasoningFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed 5-Pillar Score Breakdown */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 font-['Outfit',sans-serif]">
              Transparent Priority Scoring Algorithm Breakdown
            </h4>
            <PriorityScoreGauge
              score={analysis.priorityScore}
              breakdown={analysis.scoreBreakdown}
              showBreakdown={true}
            />
          </div>

          {/* Recommended Municipal Action */}
          <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-lg border border-indigo-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 block mb-1">
              AI-Generated Municipal Action Plan
            </span>
            <h4 className="text-base font-bold font-['Outfit',sans-serif] text-white">
              Recommended Intervention
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed">
              {analysis.recommendedAction}
            </p>
          </div>

          {/* Hotspot Correlation Banner */}
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-500 text-white">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-rose-950 font-['Outfit',sans-serif]">
                  Aggregated with Active Hotspot Cluster
                </span>
                <p className="text-[11px] text-rose-800 mt-0.5">
                  This report has been merged with 247 similar citizen requests in {analysis.location}.
                </p>
              </div>
            </div>

            <button
              onClick={onNavigateToHotspots}
              id="view-hotspot-from-analysis-btn"
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow transition-all active:scale-95 flex items-center gap-1"
            >
              <span>View Hotspot</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Navigation Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={onSubmitAnother}
              id="submit-another-request-btn"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Submit Another Request</span>
            </button>

            <button
              onClick={onNavigateToDashboard}
              id="view-gov-dashboard-after-analysis-btn"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>View Impact on Government Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
