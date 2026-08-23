import React from 'react';
import { ScoreBreakdown } from '../types';
import { ShieldCheck, Info, HelpCircle } from 'lucide-react';

interface PriorityScoreGaugeProps {
  score: number;
  breakdown?: ScoreBreakdown;
  size?: 'sm' | 'md' | 'lg';
  showBreakdown?: boolean;
}

export const PriorityScoreGauge: React.FC<PriorityScoreGaugeProps> = ({
  score,
  breakdown,
  size = 'md',
  showBreakdown = false,
}) => {
  // Score color tier
  const getColor = (s: number) => {
    if (s >= 85) return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200', stroke: '#e11d48', badge: 'bg-rose-100 text-rose-800' };
    if (s >= 75) return { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', stroke: '#d97706', badge: 'bg-amber-100 text-amber-800' };
    if (s >= 60) return { text: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', stroke: '#ca8a04', badge: 'bg-yellow-100 text-yellow-800' };
    return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', stroke: '#059669', badge: 'bg-emerald-100 text-emerald-800' };
  };

  const getTierLabel = (s: number) => {
    if (s >= 85) return 'Critical Priority';
    if (s >= 75) return 'High Priority';
    if (s >= 60) return 'Medium Priority';
    return 'Moderate / Routine';
  };

  const theme = getColor(score);
  const radius = size === 'lg' ? 44 : size === 'md' ? 36 : 28;
  const strokeWidth = size === 'lg' ? 8 : size === 'md' ? 6 : 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3">
        {/* SVG Circular Gauge */}
        <div className="relative inline-flex items-center justify-center">
          <svg
            className={`${size === 'lg' ? 'w-28 h-28' : size === 'md' ? 'w-24 h-24' : 'w-18 h-18'} -rotate-90 transform`}
            viewBox="0 0 100 100"
          >
            {/* Background Circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              className="text-slate-200"
              strokeWidth={strokeWidth}
              stroke="currentColor"
              fill="transparent"
            />
            {/* Progress Arc */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={theme.stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className={`font-['Outfit',sans-serif] font-bold ${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-xl' : 'text-base'} ${theme.text}`}>
              {score}
            </span>
            <span className="text-[10px] text-slate-400 -mt-1 font-medium">/ 100</span>
          </div>
        </div>

        {/* Text Details */}
        <div>
          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${theme.badge}`}>
            {getTierLabel(score)}
          </span>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            <span>AI Transparent Score</span>
          </p>
        </div>
      </div>

      {/* Optional Mathematical Breakdown Matrix */}
      {showBreakdown && breakdown && (
        <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center justify-between text-slate-500 font-semibold text-[11px] uppercase tracking-wider">
            <span>Score Dimension</span>
            <span>Weight Contribution</span>
          </div>

          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>1. Citizen Urgency (30%)</span>
                <span>{breakdown.urgencyWeight} / 30 pts</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-0.5">
                <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${(breakdown.urgencyWeight / 30) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>2. Request Frequency & Recurrence (25%)</span>
                <span>{breakdown.frequencyWeight} / 25 pts</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-0.5">
                <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${(breakdown.frequencyWeight / 25) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>3. Population Exposure (20%)</span>
                <span>{breakdown.populationWeight} / 20 pts</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-0.5">
                <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: `${(breakdown.populationWeight / 20) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>4. Essential Service Criticality (15%)</span>
                <span>{breakdown.criticalityWeight} / 15 pts</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-0.5">
                <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${(breakdown.criticalityWeight / 15) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>5. Geographic Density (10%)</span>
                <span>{breakdown.geoDensityWeight} / 10 pts</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-0.5">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${(breakdown.geoDensityWeight / 10) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="p-2 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-500 flex items-start gap-1.5 mt-2">
            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span>
              Priority score is computed via an explainable framework combining citizen urgency, demand frequency, demographic density, and public utility tiering.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
