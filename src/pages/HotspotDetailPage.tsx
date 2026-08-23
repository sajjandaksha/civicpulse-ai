import React from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Flame, 
  Users, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  Globe2
} from 'lucide-react';
import { CitizenRequest, Hotspot } from '../types';
import { PriorityScoreGauge } from '../components/PriorityScoreGauge';

interface HotspotDetailPageProps {
  hotspot: Hotspot;
  requests: CitizenRequest[];
  onBack: () => void;
  onNavigateToRecommendation: (hotspotId: string) => void;
}

export const HotspotDetailPage: React.FC<HotspotDetailPageProps> = ({
  hotspot,
  requests,
  onBack,
  onNavigateToRecommendation,
}) => {
  // Filter requests that belong to this hotspot's category or district
  const relatedRequests = requests.filter(
    (r) => r.district.toLowerCase() === hotspot.district.toLowerCase() || r.category === hotspot.category
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          id="hotspot-detail-back-btn"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to National Dashboard</span>
        </button>

        <span className="text-xs text-slate-400 font-mono">
          ID: {hotspot.id}
        </span>
      </div>

      {/* Hero Header */}
      <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-bold uppercase bg-rose-950 text-rose-300 border border-rose-800">
                Demand Hotspot Active
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{hotspot.district}, {hotspot.state}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-['Outfit',sans-serif] text-white">
              {hotspot.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              {hotspot.primaryIssue}
            </p>
          </div>

          {/* Priority Score Box */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 shrink-0">
            <PriorityScoreGauge score={hotspot.priorityScore} size="lg" />
          </div>
        </div>

        {/* 4 Stat Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800 text-center">
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Inflow</span>
            <span className="text-xl font-bold text-white font-['Outfit',sans-serif]">{hotspot.requestCount}</span>
            <span className="text-[10px] text-slate-500 block">Verified citizen reports</span>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Critical Urgency</span>
            <span className="text-xl font-bold text-rose-400 font-['Outfit',sans-serif]">{hotspot.criticalCount}</span>
            <span className="text-[10px] text-slate-500 block">Immediate risk</span>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Affected Population</span>
            <span className="text-xl font-bold text-sky-400 font-['Outfit',sans-serif]">{hotspot.affectedPopulation.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-500 block">Residents in cluster</span>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Category</span>
            <span className="text-xl font-bold text-amber-400 font-['Outfit',sans-serif]">{hotspot.category}</span>
            <span className="text-[10px] text-slate-500 block">Essential Public Service</span>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: AI Synthesis & Recommendation (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* AI Hotspot Synthesis */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="text-base font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                AI Infrastructure Synthesis
              </h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {hotspot.aiSummary}
            </p>

            {/* Affected Neighborhoods */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2 font-['Outfit',sans-serif]">
                Key Impacted Wards & Localities
              </span>
              <div className="flex flex-wrap gap-2">
                {hotspot.neighborhoods.map((n, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs font-semibold border border-slate-200">
                    📍 {n}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Recommended Intervention Plan */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-3xl border border-indigo-800 p-6 sm:p-7 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-['Outfit',sans-serif]">
                Capital Intervention Action Plan
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-950 text-sky-300 border border-sky-800">
                Gemini Synthesized
              </span>
            </div>

            <h3 className="text-lg font-bold font-['Outfit',sans-serif]">
              Recommended Municipal Action
            </h3>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {hotspot.recommendedAction}
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigateToRecommendation(hotspot.id)}
                id="view-full-policy-brief-from-detail-btn"
                className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Open Full Capital Project Proposal Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Underlying Citizen Evidence Feed (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 font-['Outfit',sans-serif]">
                Underlying Ground Evidence
              </span>
              <h3 className="text-base font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Citizen Feedback Feed
              </h3>
            </div>
            <Globe2 className="w-4 h-4 text-slate-400" />
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {relatedRequests.map((req) => (
              <div key={req.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-sky-100 text-sky-800">
                    {req.language}
                  </span>
                  <span className="font-bold text-rose-600">
                    Priority: {req.priorityScore}/100
                  </span>
                </div>

                <p className="text-slate-700 italic">
                  "{req.originalText}"
                </p>

                <p className="text-slate-900 font-medium bg-white p-2 rounded-xl border border-slate-200">
                  🇬🇧 {req.translatedText}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                  <span>📍 {req.ward || req.city}</span>
                  <span>{new Date(req.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
