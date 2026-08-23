import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  FileText, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Users, 
  ArrowRight, 
  MapPin, 
  ShieldCheck, 
  Flame, 
  Send,
  Printer,
  ChevronDown,
  Tag
} from 'lucide-react';
import { AIRecommendation, Hotspot } from '../types';

interface AIRecommendationsPageProps {
  recommendations: AIRecommendation[];
  hotspots: Hotspot[];
  selectedHotspotId?: string;
  onNavigateToHotspotDetail: (hotspotId: string) => void;
  onNavigateToDashboard: () => void;
}

export const AIRecommendationsPage: React.FC<AIRecommendationsPageProps> = ({
  recommendations,
  hotspots,
  selectedHotspotId,
  onNavigateToHotspotDetail,
  onNavigateToDashboard,
}) => {
  const [activeRecId, setActiveRecId] = useState<string>(
    recommendations.find((r) => r.hotspotId === selectedHotspotId)?.id || recommendations[0]?.id || 'rec-01'
  );
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const activeRec = recommendations.find((r) => r.id === activeRecId) || recommendations[0];
  const relatedHotspot = hotspots.find((h) => h.id === activeRec?.hotspotId);

  const handleExportBrief = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-950 text-amber-300 border border-amber-800 tracking-wider">
              Decision-Support Engine
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-indigo-300 flex items-center gap-1 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Powered by Google Gemini 3.7 Flash
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-['Outfit',sans-serif] text-white">
            AI Capital Recommendations & Policy Briefs
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Evidence-backed capital expenditure proposals synthesized from multilingual citizen reports and geographic clustering.
          </p>
        </div>

        {/* Export / Print Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportBrief}
            id="export-pdf-brief-btn"
            disabled={isExporting}
            className="px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            {isExporting ? (
              <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin"></span>
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>Export Capital Project Brief</span>
          </button>
        </div>
      </div>

      {exportSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Municipal Project Proposal Brief successfully prepared for download and department dispatch.</span>
        </div>
      )}

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Proposals Selector List (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit',sans-serif]">
              Active Policy Proposals
            </span>
            <span className="text-xs text-slate-400 font-mono">{recommendations.length} synthesized</span>
          </div>

          <div className="space-y-2">
            {recommendations.map((rec) => {
              const isActive = rec.id === activeRecId;

              return (
                <div
                  key={rec.id}
                  onClick={() => setActiveRecId(rec.id)}
                  id={`rec-item-${rec.id}`}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-1 ring-sky-500'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        isActive ? 'bg-sky-950 text-sky-400 border border-sky-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {rec.problemCategory}
                      </span>
                      <h4 className="font-bold text-sm mt-1.5 font-['Outfit',sans-serif]">
                        {rec.locationName}
                      </h4>
                    </div>

                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      rec.priorityScore >= 85
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {rec.priorityScore} pts
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span>📍 {rec.district}, {rec.state}</span>
                    <span className="font-semibold text-emerald-400">{rec.estimatedBudgetRange}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Policy Brief Card (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          {activeRec && (
            <div>
              {/* Proposal Header Banner */}
              <div className="p-6 sm:p-8 bg-slate-900 text-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-950 text-sky-300 border border-sky-800">
                      {activeRec.problemCategory} Infrastructure
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-300">
                      Target Area: <strong>{activeRec.locationName}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">AI Priority Score:</span>
                    <span className="text-xl font-black text-rose-400 font-['Outfit',sans-serif]">
                      {activeRec.priorityScore}/100
                    </span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-black font-['Outfit',sans-serif] text-white">
                  Capital Project Plan: {activeRec.problemCategory} Modernization
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeRec.aiRecommendation}
                </p>

                {/* SDG Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeRec.sdgAlignment?.map((sdg, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-950 text-indigo-300 border border-indigo-800">
                      {sdg}
                    </span>
                  ))}
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Confidence: {activeRec.confidenceScore}%
                  </span>
                </div>
              </div>

              {/* Key Impact Stats Grid */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 bg-slate-50 border-b border-slate-200 text-center p-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                    Estimated Budget Outlay
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                    {activeRec.estimatedBudgetRange}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                    Evidence Recurrence
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                    {activeRec.evidence.timelineDays} Days Deficit
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                    Citizens Impacted
                  </span>
                  <span className="text-base sm:text-lg font-black text-sky-600 font-['Outfit',sans-serif]">
                    {activeRec.potentialImpactResidents.toLocaleString('en-IN')}+
                  </span>
                </div>
              </div>

              {/* Proposal Content Body */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* 1. Identified Problem & Citizen Inflow Analysis */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                    <Users className="w-4 h-4 text-sky-600" />
                    <span>1. Citizen Inflow Evidence Base</span>
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Verified Citizen Requests</span>
                        <strong className="text-slate-900 text-sm">{activeRec.evidence.citizenRequests} reports</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Recurrence Pattern</span>
                        <strong className="text-slate-900">{activeRec.evidence.recurrenceRate}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Public Criticality Tier</span>
                        <strong className="text-rose-600">{activeRec.evidence.essentialServiceCriticality}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Population Exposure</span>
                        <strong className="text-slate-900">{activeRec.evidence.populationExposure.toLocaleString('en-IN')} citizens</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Immediate Relief Actions (Short Term) */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>2. Immediate Relief Intervention (24 - 48 Hours)</span>
                  </h4>
                  <p className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 text-xs text-amber-950 font-medium leading-relaxed">
                    {activeRec.shortTermAction}
                  </p>
                </div>

                {/* 3. Long Term Capital Infrastructure Plan */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>3. Strategic Capital Overhaul Plan</span>
                  </h4>
                  <p className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-800 leading-relaxed font-medium">
                    {activeRec.longTermCapitalPlan}
                  </p>
                </div>

                {/* Dispatch & Deep Dive Actions */}
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    onClick={() => relatedHotspot && onNavigateToHotspotDetail(relatedHotspot.id)}
                    className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Hotspot Spatial Data</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onNavigateToDashboard}
                    className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Return to National Dashboard</span>
                    <Building2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
