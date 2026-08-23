import React, { useState } from 'react';
import { Hotspot, InfrastructureCategory } from '../types';
import { MapPin, Flame, Users, AlertTriangle, ChevronRight, Activity, Layers, ArrowUpRight } from 'lucide-react';

interface IndiaMapVisualizationProps {
  hotspots: Hotspot[];
  selectedHotspotId?: string;
  onSelectHotspot: (hotspot: Hotspot) => void;
  onNavigateToDetail?: (hotspotId: string) => void;
  activeCategoryFilter?: string;
}

export const IndiaMapVisualization: React.FC<IndiaMapVisualizationProps> = ({
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  onNavigateToDetail,
  activeCategoryFilter,
}) => {
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);

  // SVG coordinate transformation for India bounds
  // Longitude: 68°E (West) to 97.5°E (East)
  // Latitude: 8°N (South) to 36.5°N (North)
  const mapWidth = 560;
  const mapHeight = 600;

  const projectCoords = (lat: number, lng: number) => {
    const minLng = 68.0;
    const maxLng = 97.0;
    const minLat = 8.0;
    const maxLat = 37.0;

    const x = ((lng - minLng) / (maxLng - minLng)) * (mapWidth - 80) + 40;
    const y = ((maxLat - lat) / (maxLat - minLat)) * (mapHeight - 80) + 40;
    return { x, y };
  };

  const filteredHotspots = activeCategoryFilter && activeCategoryFilter !== 'All'
    ? hotspots.filter((h) => h.category === activeCategoryFilter)
    : hotspots;

  const getPriorityColor = (score: number) => {
    if (score >= 85) return { bg: '#e11d48', ring: 'rgba(225, 29, 72, 0.4)', text: 'text-rose-500', name: 'Critical' };
    if (score >= 75) return { bg: '#ea580c', ring: 'rgba(234, 88, 12, 0.4)', text: 'text-amber-500', name: 'High' };
    if (score >= 60) return { bg: '#ca8a04', ring: 'rgba(202, 138, 4, 0.4)', text: 'text-yellow-500', name: 'Medium' };
    return { bg: '#059669', ring: 'rgba(5, 150, 105, 0.4)', text: 'text-emerald-500', name: 'Low' };
  };

  const getCategoryIconColor = (cat: InfrastructureCategory) => {
    switch (cat) {
      case 'Water': return 'bg-sky-500';
      case 'Roads': return 'bg-amber-600';
      case 'Sanitation': return 'bg-emerald-600';
      case 'Drainage': return 'bg-teal-600';
      case 'Electricity': return 'bg-yellow-500';
      case 'Waste Management': return 'bg-stone-600';
      case 'Public Transport': return 'bg-indigo-600';
      default: return 'bg-slate-600';
    }
  };

  const selectedHotspot = hotspots.find((h) => h.id === selectedHotspotId) || null;

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col xl:flex-row">
      {/* Map Interactive Canvas */}
      <div className="relative flex-1 p-4 sm:p-6 flex flex-col items-center justify-center bg-slate-950/70">
        <div className="absolute top-4 left-4 z-10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-['Outfit',sans-serif]">
              National Infrastructure Demand Map
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Geographic Clustering across 28+ States & UTs (Illustrative Demo Model)
          </p>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10 bg-slate-900/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-slate-800 text-[11px] space-y-1">
          <div className="font-semibold text-slate-300 text-[10px] uppercase tracking-wider">AI Priority Density</div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span className="text-slate-300">Critical (85+)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="text-slate-300">High (75-84)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span className="text-slate-300">Medium (60-74)</span>
            </div>
          </div>
        </div>

        {/* SVG Map of India Container */}
        <div className="relative w-full max-w-[540px] aspect-[14/15]">
          <svg
            viewBox={`0 0 ${mapWidth} ${mapHeight}`}
            className="w-full h-full filter drop-shadow-2xl select-none"
          >
            <defs>
              <linearGradient id="indiaLandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="0.5" strokeOpacity="0.4" />
              </pattern>
            </defs>

            {/* Background Grid */}
            <rect width={mapWidth} height={mapHeight} fill="url(#gridPattern)" />

            {/* Stylized Geo Outline of India */}
            <g id="india-boundary" className="transition-all duration-300">
              {/* Generalized simplified India boundary polygon path */}
              <path
                d="M 220 50 
                   L 260 70 L 290 85 L 320 120 L 335 155 L 370 180 L 400 175 L 440 185 L 485 200 L 510 230 L 480 260 L 450 250 L 415 270 L 390 285 L 375 320 L 360 360 L 350 420 L 335 470 L 305 520 L 285 565 L 265 540 L 245 490 L 225 440 L 205 380 L 175 350 L 140 310 L 120 270 L 135 230 L 165 190 L 195 130 Z"
                fill="url(#indiaLandGradient)"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                className="opacity-90"
              />

              {/* Internal Regional Connectors */}
              <path d="M 195 130 Q 250 200 285 565" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 3" fill="none" />
              <path d="M 120 270 Q 250 300 450 250" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 3" fill="none" />
              <path d="M 220 50 Q 280 250 360 360" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 3" fill="none" />

              {/* Major Cities / Anchor Nodes */}
              <circle cx="210" cy="185" r="2" fill="#64748b" /> {/* Delhi */}
              <text x="215" y="188" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Delhi NCR</text>

              <circle cx="150" cy="340" r="2" fill="#64748b" /> {/* Mumbai */}
              <text x="110" y="343" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Mumbai</text>

              <circle cx="410" cy="275" r="2" fill="#64748b" /> {/* Kolkata */}
              <text x="415" y="278" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Kolkata</text>

              <circle cx="280" cy="460" r="2" fill="#64748b" /> {/* Chennai */}
              <text x="288" y="463" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Chennai</text>
            </g>

            {/* Hotspot Beacons */}
            {filteredHotspots.map((hotspot) => {
              const { x, y } = projectCoords(hotspot.latitude, hotspot.longitude);
              const colorInfo = getPriorityColor(hotspot.priorityScore);
              const isSelected = selectedHotspotId === hotspot.id;
              const isHovered = hoveredHotspot?.id === hotspot.id;

              // Size based on requests
              const size = Math.min(22, Math.max(12, Math.round(hotspot.requestCount / 18)));

              return (
                <g
                  key={hotspot.id}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => onSelectHotspot(hotspot)}
                  onMouseEnter={() => setHoveredHotspot(hotspot)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  id={`hotspot-node-${hotspot.id}`}
                >
                  {/* Pulsating Ring for High / Critical Priorities */}
                  {hotspot.priorityScore >= 75 && (
                    <circle
                      cx={x}
                      cy={y}
                      r={size + 6}
                      fill="none"
                      stroke={colorInfo.bg}
                      strokeWidth="1.5"
                      className="animate-ping opacity-75 origin-center"
                    />
                  )}

                  {/* Outer Highlight Ring */}
                  <circle
                    cx={x}
                    cy={y}
                    r={size + 3}
                    fill={isSelected ? '#38bdf8' : 'none'}
                    stroke={isSelected ? '#38bdf8' : colorInfo.bg}
                    strokeWidth={isSelected ? 3 : 1.5}
                    opacity={isSelected ? 0.9 : 0.6}
                  />

                  {/* Center Node Pin */}
                  <circle
                    cx={x}
                    cy={y}
                    r={size}
                    fill={colorInfo.bg}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-transform duration-200 hover:scale-125"
                  />

                  {/* Short Score Inside Pin */}
                  <text
                    x={x}
                    y={y + 3.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="Outfit, sans-serif"
                  >
                    {hotspot.priorityScore}
                  </text>

                  {/* Label Tag */}
                  <g transform={`translate(${x + size + 4}, ${y - 4})`}>
                    <rect
                      x="0"
                      y="-8"
                      width={hotspot.district.length * 5.8 + 12}
                      height="15"
                      rx="3"
                      fill="#0f172a"
                      fillOpacity="0.85"
                      stroke="#334155"
                      strokeWidth="0.5"
                    />
                    <text
                      x="6"
                      y="2"
                      fill={isSelected ? '#38bdf8' : '#e2e8f0'}
                      fontSize="9"
                      fontWeight={isSelected ? 'bold' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {hotspot.district}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Hover Tooltip Card */}
        {hoveredHotspot && (
          <div className="absolute top-16 right-4 z-20 w-64 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-700 shadow-2xl pointer-events-none">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800">
                {hoveredHotspot.category}
              </span>
              <span className="text-xs font-bold text-rose-400 font-mono">
                Priority {hoveredHotspot.priorityScore}/100
              </span>
            </div>
            <h5 className="font-bold text-sm text-white mt-1.5 font-['Outfit',sans-serif]">
              {hoveredHotspot.name}
            </h5>
            <p className="text-xs text-slate-300 mt-1 line-clamp-2">
              {hoveredHotspot.primaryIssue}
            </p>
            <div className="mt-2.5 pt-2 border-t border-slate-800 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-500 block">Citizen Requests</span>
                <span className="font-semibold text-white">{hoveredHotspot.requestCount} verified</span>
              </div>
              <div>
                <span className="text-slate-500 block">Affected Population</span>
                <span className="font-semibold text-white">{hoveredHotspot.affectedPopulation.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selected Hotspot Intelligence Side-Drawer */}
      <div className="w-full xl:w-96 bg-slate-900 border-t xl:border-t-0 xl:border-l border-slate-800 p-5 flex flex-col justify-between">
        {selectedHotspot ? (
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-950 text-rose-300 border border-rose-800">
                    Hotspot Active
                  </span>
                  <span className="text-xs text-slate-400">{selectedHotspot.state}</span>
                </div>
                <h3 className="text-lg font-bold text-white font-['Outfit',sans-serif] mt-1">
                  {selectedHotspot.name}
                </h3>
              </div>

              <div className="text-right">
                <div className="text-2xl font-black text-rose-400 font-['Outfit',sans-serif]">
                  {selectedHotspot.priorityScore}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Priority Score
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <div>
                <span className="text-[10px] text-slate-500 block">Requests</span>
                <span className="text-base font-bold text-white">{selectedHotspot.requestCount}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Critical</span>
                <span className="text-base font-bold text-rose-400">{selectedHotspot.criticalCount}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Citizens Affected</span>
                <span className="text-base font-bold text-sky-400">{selectedHotspot.affectedPopulation.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* AI Summary */}
            <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-400 mb-1">
                <Activity className="w-3.5 h-3.5" />
                <span>AI Infrastructure Synthesis</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedHotspot.aiSummary}
              </p>
            </div>

            {/* AI Recommended Intervention */}
            <div className="bg-indigo-950/50 p-3.5 rounded-xl border border-indigo-800/60">
              <span className="text-[10px] font-bold uppercase text-indigo-300 tracking-wider block mb-1">
                Priority Action Plan
              </span>
              <p className="text-xs text-indigo-100 font-medium">
                {selectedHotspot.recommendedAction}
              </p>
            </div>

            {/* Affected Neighborhoods */}
            <div>
              <span className="text-[11px] text-slate-400 font-medium block mb-1.5">
                Key Affected Neighborhoods & Wards:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedHotspot.neighborhoods.map((n, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                    {n}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2">
              <button
                onClick={() => onNavigateToDetail && onNavigateToDetail(selectedHotspot.id)}
                id="view-hotspot-detail-action-btn"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-sky-500 hover:bg-sky-600 active:scale-98 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md"
              >
                <span>Drill Down into Hotspot Intelligence</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <Flame className="w-10 h-10 text-slate-700 mb-2" />
            <h4 className="text-sm font-semibold text-slate-400">Select a Demand Hotspot</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">
              Click on any hotspot beacon on the India map to inspect citizen complaint density and AI governance recommendations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
